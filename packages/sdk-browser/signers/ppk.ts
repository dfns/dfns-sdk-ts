import { Buffer } from 'buffer'

import {
  AllowCredentialWithSalt,
  CredentialSigner,
  DfnsApiClient,
  DfnsError,
  KeyAssertion,
  PasswordProtectedKeyAllowCredential,
} from '@dfns/sdk'
import { CreateCredentialBody } from '@dfns/sdk/types/auth'
import { DfnsBaseApiOptions } from '@dfns/sdk/types/generic'
import { fromBase64Url, sealSecret, toBase64Url } from '@dfns/sdk/utils'

import { IsolatedKeyHandle } from '../worker/handle'
import { namedError } from '../worker/protocol'

const DEFAULT_TTL_MS = 60_000

const deriveSaltFromUsername = async (username: string): Promise<Uint8Array<ArrayBuffer>> => {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(username.toLowerCase().trim()))
  return new Uint8Array(digest)
}

const derivePasswordVerifier = async (password: string, salt: Uint8Array<ArrayBuffer>): Promise<ArrayBuffer> => {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, [
    'deriveBits',
  ])
  const verifier = await crypto.subtle.deriveBits(
    {
      hash: 'SHA-256',
      iterations: 600_000,
      name: 'PBKDF2',
      salt: new Uint8Array([...new TextEncoder().encode('verifier:v2:'), ...salt]),
    },
    material,
    256
  )
  return verifier
}

const deriveProof = async (password: string, salt: string, challengeIdentifier: string): Promise<string> => {
  const verifier = await derivePasswordVerifier(password, new Uint8Array(fromBase64Url(salt)))
  const key = await crypto.subtle.importKey('raw', verifier, { hash: 'SHA-256', name: 'HMAC' }, false, ['sign'])
  const proof = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(challengeIdentifier))
  return toBase64Url(Buffer.from(proof))
}

const spawnWorker = (): IsolatedKeyHandle => {
  const worker = new Worker(new URL('../worker/dedicatedWorker', import.meta.url), { type: 'module' })
  return new IsolatedKeyHandle(worker)
}

export type PasswordProtectedKeyAttestation = Omit<
  Extract<CreateCredentialBody, { credentialKind: 'PasswordProtectedKey' }>,
  'challengeIdentifier' | 'credentialName'
>

export type PasswordProtectedKeyData =
  | { version?: 1; credId: string; wrappedKey: string; username: string }
  | { version: 2; credId: string; wrappedKey: string; salt: string }

export class PasswordProtectedKeySigner {
  private handle: IsolatedKeyHandle | null = null
  private ttlTimer: ReturnType<typeof setTimeout> | null = null

  constructor(private readonly keyData: PasswordProtectedKeyData, private readonly ttlMs: number = DEFAULT_TTL_MS) {}

  static async create(
    options: { challenge: string },
    password: string,
    apiOptions: Pick<DfnsBaseApiOptions, 'baseUrl'>
  ): Promise<PasswordProtectedKeyAttestation> {
    const salt = crypto.getRandomValues(new Uint8Array(16))
    const handle = spawnWorker()
    try {
      const [{ publicKey, credId, wrappedKey }, passwordVerifier, session] = await Promise.all([
        handle.create({ password, salt, version: 2 }),
        derivePasswordVerifier(password, salt),
        new DfnsApiClient({ baseUrl: apiOptions.baseUrl }).auth.createSecretsImportSession(),
      ])
      if (!wrappedKey) {
        throw namedError(
          'InvalidArgument',
          'IsolatedKey.create did not return a wrappedKey despite a password being provided'
        )
      }

      const clientData = JSON.stringify({ type: 'key.create', challenge: options.challenge })
      const clientDataHash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clientData))
      const fingerprint = JSON.stringify({
        clientDataHash: Buffer.from(clientDataHash).toString('hex'),
        publicKey,
      })

      const { signature: sigB64Url } = await handle.sign(fingerprint)
      const signatureHex = fromBase64Url(sigB64Url).toString('hex')

      const attestationData = JSON.stringify({
        algorithm: 'SHA256',
        publicKey,
        signature: signatureHex,
      })

      return {
        credentialKind: 'PasswordProtectedKey',
        credentialInfo: {
          attestationData: toBase64Url(Buffer.from(attestationData)),
          clientData: toBase64Url(Buffer.from(clientData)),
          credId,
        },
        version: 2,
        encryptedPrivateKey: await sealSecret(session, wrappedKey),
        passwordVerifier: await sealSecret(session, toBase64Url(Buffer.from(passwordVerifier))),
        salt: toBase64Url(Buffer.from(salt)),
      }
    } finally {
      await handle.close()
    }
  }

  get credId(): string {
    return this.keyData.credId
  }

  isUnlocked(): boolean {
    return this.handle !== null
  }

  async unlock(password: string): Promise<void> {
    await this.lock()
    const handle = spawnWorker()
    try {
      const { keyData } = this
      const salt =
        keyData.version === 2
          ? new Uint8Array(fromBase64Url(keyData.salt))
          : await deriveSaltFromUsername(keyData.username)
      await handle.unlock({
        credId: keyData.credId,
        wrappedKey: keyData.wrappedKey,
        password,
        salt,
        version: keyData.version ?? 1,
      })
      if (this.handle) {
        // Another unlock won the race during our handle.unlock() await. Terminate our worker
        // rather than orphan it — overwriting this.handle would drop the winner's reference and
        // leave a decrypted-key worker with no TTL and nothing holding it.
        handle.terminate()
        return
      }
      this.handle = handle
      this.resetTtl()
    } catch (err) {
      handle.terminate()
      throw err
    }
  }

  async sign(options: {
    challenge: string
    allowCredentials?: { passwordProtectedKey?: { id: string }[] }
  }): Promise<KeyAssertion> {
    if (!this.handle) {
      throw namedError('InvalidOperation', 'PasswordProtectedKey is locked; call unlock(password) first')
    }

    const { credId } = this.keyData
    const allowedIds = options.allowCredentials?.passwordProtectedKey?.map((c) => c.id) ?? []
    if (!allowedIds.includes(credId)) {
      throw namedError(
        'InvalidArgument',
        `${credId} does not match allowed password-protected credentials: ${allowedIds.join(', ')}`
      )
    }

    const clientData = JSON.stringify({ challenge: options.challenge, type: 'key.get' })

    this.resetTtl()
    let signature: string
    try {
      ;({ signature } = await this.handle.sign(clientData))
    } catch (err) {
      if (err instanceof Error && (err.name === 'WorkerCrashed' || err.name === 'DispatchFailed')) {
        this.clearTtl()
        this.handle.terminate()
        this.handle = null
      }
      throw err
    }

    return {
      kind: 'Key',
      credentialAssertion: {
        credId,
        clientData: toBase64Url(Buffer.from(clientData)),
        signature,
      },
    }
  }

  async lock(): Promise<void> {
    this.clearTtl()
    const h = this.handle
    this.handle = null
    if (h) {
      await h.close()
    }
  }

  private resetTtl(): void {
    this.clearTtl()
    this.ttlTimer = setTimeout(() => {
      this.handle?.terminate()
      this.handle = null
      this.ttlTimer = null
    }, this.ttlMs)
  }

  private clearTtl(): void {
    if (this.ttlTimer) {
      clearTimeout(this.ttlTimer)
      this.ttlTimer = null
    }
  }
}

export type PromptResult = {
  password: string
}

export type PromptCallback = (opts: { lastError?: Error }) => Promise<PromptResult>

export class PasswordProtectedKeyRing implements CredentialSigner<KeyAssertion> {
  private signers: PasswordProtectedKeySigner[] = []
  private signerIds: readonly string[] = []
  private current: PasswordProtectedKeySigner | null = null

  constructor(
    private readonly username: string,
    private readonly prompt: PromptCallback,
    private readonly apiOptions: Pick<DfnsBaseApiOptions, 'baseUrl'>,
    private readonly ttlMs?: number
  ) {}

  async sign(options: {
    challenge: string
    challengeIdentifier?: string
    allowCredentials?: { passwordProtectedKey?: PasswordProtectedKeyAllowCredential[] }
  }): Promise<KeyAssertion> {
    const ppks = options.allowCredentials?.passwordProtectedKey ?? []
    if (ppks.length === 0) {
      throw namedError('InvalidArgument', 'challenge has no password-protected credentials')
    }

    const ids = ppks.map((p) => p.id)
    if (!sameIds(this.signerIds, ids)) {
      await this.reset()
      this.signers = ppks.flatMap((p) =>
        p.version === 2
          ? []
          : [
              new PasswordProtectedKeySigner(
                { credId: p.id, username: this.username, wrappedKey: p.encryptedPrivateKey },
                this.ttlMs
              ),
            ]
      )
      this.signerIds = ids
    }

    // The current signer's handle may have been terminated by its own TTL timer. Drop the stale
    // reference so the prompt loop re-unlocks, rather than calling sign() on a locked handle.
    if (this.current && !this.current.isUnlocked()) {
      this.current = null
    }

    let lastError: Error | undefined
    while (!this.current) {
      const { password } = await this.prompt({ lastError })
      lastError = undefined
      try {
        this.current = await this.unlock(password, ppks, options.challengeIdentifier)
      } catch (err) {
        if (err instanceof Error && (err.name === 'UnlockFailed' || err.name === 'RateLimited')) {
          lastError = err
          continue
        }
        throw err
      }
    }

    return this.current.sign(options)
  }

  async reset(): Promise<void> {
    const c = this.current
    this.current = null
    this.signers = []
    this.signerIds = []
    if (c) await c.lock()
  }

  private async unlock(
    password: string,
    ppks: PasswordProtectedKeyAllowCredential[],
    challengeIdentifier?: string
  ): Promise<PasswordProtectedKeySigner> {
    let failure = namedError('UnlockFailed', 'key could not be unlocked; check the password')
    let brokenKeyError: unknown
    for (const signer of this.signers) {
      try {
        await signer.unlock(password)
        return signer
      } catch (err) {
        if (err instanceof Error && err.name === 'UnlockFailed') {
          failure = err
          continue
        }
        brokenKeyError ??= err
      }
    }

    const unreleased = ppks.filter(
      (p): p is AllowCredentialWithSalt => p.version === 2 && !this.signers.some((signer) => signer.credId === p.id)
    )
    if (unreleased.length === 0) {
      throw brokenKeyError ?? failure
    }

    const signer = await this.release(password, unreleased, challengeIdentifier)
    await signer.unlock(password)
    this.signers.push(signer)
    return signer
  }

  private async release(
    password: string,
    ppks: AllowCredentialWithSalt[],
    challengeIdentifier?: string
  ): Promise<PasswordProtectedKeySigner> {
    if (!challengeIdentifier) {
      throw namedError('InvalidArgument', 'a challengeIdentifier is required to release a password-protected key')
    }

    const auth = new DfnsApiClient({ baseUrl: this.apiOptions.baseUrl }).auth
    const [session, proofs] = await Promise.all([
      auth.createSecretsImportSession(),
      Promise.all(
        ppks.map(async (p) => ({ credId: p.id, proof: await deriveProof(password, p.salt, challengeIdentifier) }))
      ),
    ])

    let released: { credId: string; encryptedPrivateKey: string }
    try {
      released = await auth.releasePasswordProtectedKey({
        body: {
          challengeIdentifier,
          proofs: await Promise.all(
            proofs.map(async ({ credId, proof }) => ({ credId, proof: await sealSecret(session, proof) }))
          ),
        },
      })
    } catch (err) {
      if (err instanceof DfnsError && err.httpStatus === 401 && err.message === 'Invalid proof.') {
        throw namedError('UnlockFailed', err.message)
      }
      if (err instanceof DfnsError && err.httpStatus === 429) {
        throw namedError('RateLimited', err.message)
      }
      throw err
    }

    const ppk = ppks.find((p) => p.id === released.credId)
    if (!ppk) {
      throw namedError('InvalidOperation', `released ${released.credId} is not one of the challenge credentials`)
    }
    return new PasswordProtectedKeySigner(
      { version: 2, credId: ppk.id, wrappedKey: released.encryptedPrivateKey, salt: ppk.salt },
      this.ttlMs
    )
  }
}

const sameIds = (a: readonly string[], b: readonly string[]): boolean => {
  if (a.length !== b.length) return false
  const seen = new Set(a)
  return b.every((id) => seen.has(id))
}
