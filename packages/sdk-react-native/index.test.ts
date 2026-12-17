import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

import * as esbuild from 'esbuild'

type PasskeyGetRequest = {
  challenge: string
  rpId: string
  timeout?: number
  userVerification?: string
  allowCredentials?: { id: string; type: string }[]
}

type PasskeyCreateRequest = {
  challenge: string
  timeout?: number
  rp: { id: string; name: string }
  user: { id: string; name: string; displayName: string }
  attestation?: string
  pubKeyCredParams: { type: string; alg: number }[]
  excludeCredentials?: { id: string; type: string; transports?: string[] }[]
  authenticatorSelection?: {
    residentKey: string
    requireResidentKey: boolean
    userVerification: string
  }
}

type PasskeyFailure = { error: string; message: string } | 'dfns' | 'error' | 'unknown'

type PasskeyGlobals = {
  __dfnsPlatform?: string
  __dfnsPasskeyGets?: PasskeyGetRequest[]
  __dfnsPasskeyCreates?: PasskeyCreateRequest[]
  __dfnsPasskeyError?: PasskeyFailure
}

type SignedAssertion = {
  kind: string
  credentialAssertion: {
    credId: string
    clientData: string
    authenticatorData: string
    signature: string
    userHandle?: string
  }
}

type CreatedCredential = {
  credentialKind: string
  credentialInfo: {
    credId: string
    clientData: string
    attestationData: string
  }
}

type Signer = {
  sign(challenge: object): Promise<SignedAssertion>
  create(challenge: object): Promise<CreatedCredential>
}

const webauthnCredentials = [
  { id: 'wa-1', type: 'public-key' as const },
  { id: 'wa-2', type: 'public-key' as const },
]

const actionChallenge = {
  challenge: 'challenge-1',
  challengeIdentifier: 'ch-1',
  externalAuthenticationUrl: '',
  supportedCredentialKinds: [],
  userVerification: 'required' as const,
  allowCredentials: {
    webauthn: webauthnCredentials,
    key: [{ id: 'key-1', type: 'public-key' as const }],
    passwordProtectedKey: [{ id: 'ppk-1', type: 'public-key' as const, encryptedPrivateKey: 'cipher' }],
  },
}

const registrationChallenge = {
  kind: 'Fido2' as const,
  challenge: 'challenge-reg',
  challengeIdentifier: 'ch-reg',
  temporaryAuthenticationToken: 'temp-token',
  attestation: 'none' as const,
  pubKeyCredParams: [{ type: 'public-key' as const, alg: -7 }],
  authenticatorSelection: {
    residentKey: 'preferred' as const,
    requireResidentKey: false,
    userVerification: 'preferred' as const,
  },
  user: {
    id: 'user-1',
    name: 'user@acme.com',
    displayName: 'User One',
  },
  excludeCredentials: [{ id: 'old-1', type: 'public-key' as const, transports: ['internal'] }],
}

const cancelledPrompt = {
  error: 'UserCancelled',
  message: 'The user cancelled the request.',
}

const relyingParty = { id: 'acme.com', name: 'Acme' }

const stubs: Record<string, string> = {
  'react-native': `
export const Platform = {
  get OS() {
    return globalThis.__dfnsPlatform || 'android'
  },
}
`,
  'react-native-passkey': `
import { DfnsError } from '@dfns/sdk'

const raise = (failure) => {
  if (failure == null) return
  if (failure === 'dfns') throw new DfnsError(409, 'already mapped', { reason: 'exists' })
  if (failure === 'error') throw new Error('bridge down')
  if (failure === 'unknown') throw 'native failure'
  throw failure
}

export const Passkey = {
  async get(request) {
    globalThis.__dfnsPasskeyGets.push(request)
    raise(globalThis.__dfnsPasskeyError)
    return {
      id: 'cred-signed',
      response: {
        clientDataJSON: 'client-data',
        authenticatorData: 'auth-data',
        signature: 'sig',
        userHandle: 'handle',
      },
    }
  },
  async create(request) {
    globalThis.__dfnsPasskeyCreates.push(request)
    raise(globalThis.__dfnsPasskeyError)
    return {
      id: 'cred-created',
      response: {
        attestationObject: 'attestation',
        clientDataJSON: 'client-data',
      },
    }
  },
}
`,
  '@dfns/sdk': `
export class DfnsError extends Error {
  constructor(httpStatus, message, context) {
    super(message)
    this.name = 'DfnsError'
    this.httpStatus = httpStatus
    this.context = context
  }
}
`,
  '@dfns/sdk/utils': `
export const toBase64Url = (value) => Buffer.from(String(value)).toString('base64url')
`,
}

const stubNativeModules: esbuild.Plugin = {
  name: 'stub-native-modules',
  setup(build) {
    build.onResolve({ filter: /.*/ }, (args) => {
      if (args.path in stubs) return { path: args.path, namespace: 'stub' }
      return null
    })
    build.onLoad({ filter: /.*/, namespace: 'stub' }, (args) => ({
      contents: stubs[args.path],
      loader: 'js',
    }))
  },
}

let signerModule: Promise<{ PasskeysSigner: new (conf: { relyingParty: typeof relyingParty; timeout?: number }) => Signer }>

const loadModule = () => {
  if (!signerModule) {
    signerModule = (async () => {
      const outdir = mkdtempSync(join(tmpdir(), 'sdk-react-native-'))
      const outfile = join(outdir, 'signer.mjs')
      await esbuild.build({
        entryPoints: [fileURLToPath(new URL('./index.ts', import.meta.url))],
        bundle: true,
        format: 'esm',
        platform: 'node',
        outfile,
        plugins: [stubNativeModules],
      })
      return import(pathToFileURL(outfile).href)
    })()
  }
  return signerModule
}

const globals = () => globalThis as PasskeyGlobals

const loadSigner = async (platform: 'android' | 'ios', timeout?: number) => {
  const state = globals()
  state.__dfnsPlatform = platform
  state.__dfnsPasskeyGets = []
  state.__dfnsPasskeyCreates = []
  state.__dfnsPasskeyError = undefined
  const loaded = await loadModule()
  return new loaded.PasskeysSigner({
    relyingParty,
    ...(timeout === undefined ? {} : { timeout }),
  })
}

const recordedGets = () => globals().__dfnsPasskeyGets ?? []
const recordedCreates = () => globals().__dfnsPasskeyCreates ?? []

const assertCancelled = (err: unknown) => {
  const failure = err as { name?: string; message?: string; httpStatus?: number; context?: unknown }
  assert.equal(failure.name, 'DfnsError')
  assert.equal(failure.message, cancelledPrompt.message)
  assert.equal(failure.httpStatus, -1)
  assert.deepEqual(failure.context, { error: 'UserCancelled' })
  return true
}

const assertPreservedDfnsError = (err: unknown) => {
  const failure = err as { name?: string; message?: string; httpStatus?: number; context?: unknown }
  assert.equal(failure.name, 'DfnsError')
  assert.equal(failure.message, 'already mapped')
  assert.equal(failure.httpStatus, 409)
  assert.deepEqual(failure.context, { reason: 'exists' })
  return true
}

const encodedUserId = Buffer.from(registrationChallenge.user.id).toString('base64url')

describe('PasskeysSigner.sign', () => {
  for (const platform of ['android', 'ios'] as const) {
    const userVerification = platform === 'ios' ? 'preferred' : 'required'

    it(`sends only webauthn credentials on ${platform}`, async () => {
      const signer = await loadSigner(platform)
      const signed = await signer.sign(actionChallenge)

      assert.deepEqual(signed, {
        kind: 'Fido2',
        credentialAssertion: {
          credId: 'cred-signed',
          clientData: 'client-data',
          authenticatorData: 'auth-data',
          signature: 'sig',
          userHandle: 'handle',
        },
      })
      assert.deepEqual(recordedGets(), [
        {
          challenge: 'challenge-1',
          allowCredentials: webauthnCredentials,
          rpId: 'acme.com',
          userVerification,
          timeout: 60000,
        },
      ])
    })

    it(`omits the allow list when ${platform} is not given one`, async () => {
      const { allowCredentials, ...challenge } = actionChallenge
      const signer = await loadSigner(platform)
      await signer.sign(challenge)

      assert.equal(recordedGets()[0].allowCredentials, undefined)
      assert.equal(recordedGets()[0].userVerification, userVerification)
    })

    it(`does not forward key credentials when the webauthn list is missing on ${platform}`, async () => {
      const signer = await loadSigner(platform)
      await signer.sign({
        ...actionChallenge,
        allowCredentials: {
          key: actionChallenge.allowCredentials.key,
          passwordProtectedKey: actionChallenge.allowCredentials.passwordProtectedKey,
        },
      })

      assert.deepEqual(recordedGets()[0].allowCredentials, [])
    })

    it(`uses a configured timeout when signing on ${platform}`, async () => {
      const signer = await loadSigner(platform, 15000)
      await signer.sign(actionChallenge)

      assert.equal(recordedGets()[0].timeout, 15000)
      assert.equal(recordedGets()[0].rpId, 'acme.com')
    })

    it(`maps a cancelled ${platform} sign prompt to DfnsError`, async () => {
      const signer = await loadSigner(platform)
      globals().__dfnsPasskeyError = cancelledPrompt

      await assert.rejects(signer.sign(actionChallenge), assertCancelled)
      assert.deepEqual(recordedGets()[0].allowCredentials, webauthnCredentials)
    })

    it(`signs on ${platform} after the user cancels`, async () => {
      const signer = await loadSigner(platform)
      globals().__dfnsPasskeyError = cancelledPrompt
      await assert.rejects(signer.sign(actionChallenge), assertCancelled)

      globals().__dfnsPasskeyError = undefined
      const signed = await signer.sign(actionChallenge)

      assert.equal(signed.credentialAssertion.credId, 'cred-signed')
      assert.equal(recordedGets().length, 2)
      assert.deepEqual(recordedGets()[1].allowCredentials, webauthnCredentials)
      assert.equal(recordedGets()[1].userVerification, userVerification)
    })
  }

  it('preserves a DfnsError thrown by the native sign prompt', async () => {
    const signer = await loadSigner('android')
    globals().__dfnsPasskeyError = 'dfns'

    await assert.rejects(signer.sign(actionChallenge), assertPreservedDfnsError)
  })

  it('preserves a DfnsError thrown by the native sign prompt on iOS', async () => {
    const signer = await loadSigner('ios')
    globals().__dfnsPasskeyError = 'dfns'

    await assert.rejects(signer.sign(actionChallenge), assertPreservedDfnsError)
  })

  it('wraps a native Error from the sign prompt', async () => {
    const signer = await loadSigner('android')
    globals().__dfnsPasskeyError = 'error'

    await assert.rejects(signer.sign(actionChallenge), (err: unknown) => {
      const failure = err as { name?: string; message?: string; httpStatus?: number; context?: unknown }
      assert.equal(failure.name, 'DfnsError')
      assert.equal(failure.message, 'bridge down')
      assert.equal(failure.httpStatus, -1)
      assert.equal(failure.context, undefined)
      return true
    })
  })

  it('wraps an unknown sign failure as DfnsError', async () => {
    const signer = await loadSigner('ios')
    globals().__dfnsPasskeyError = 'unknown'

    await assert.rejects(signer.sign(actionChallenge), (err: unknown) => {
      const failure = err as { name?: string; message?: string; httpStatus?: number }
      assert.equal(failure.name, 'DfnsError')
      assert.equal(failure.message, 'Passkey request failed')
      assert.equal(failure.httpStatus, -1)
      return true
    })
  })
})

describe('PasskeysSigner.create', () => {
  for (const platform of ['android', 'ios'] as const) {
    it(`registers a passkey on ${platform}`, async () => {
      const signer = await loadSigner(platform)
      const created = await signer.create(registrationChallenge)

      assert.deepEqual(created, {
        credentialKind: 'Fido2',
        credentialInfo: {
          credId: 'cred-created',
          attestationData: 'attestation',
          clientData: 'client-data',
        },
      })

      const request = recordedCreates()[0]
      assert.equal(request.challenge, 'challenge-reg')
      assert.equal(request.timeout, 60000)
      assert.deepEqual(request.rp, relyingParty)
      assert.deepEqual(request.user, {
        displayName: 'User One',
        id: encodedUserId,
        name: 'user@acme.com',
      })
      assert.equal(request.attestation, 'none')
      assert.deepEqual(request.pubKeyCredParams, registrationChallenge.pubKeyCredParams)
      assert.deepEqual(request.authenticatorSelection, registrationChallenge.authenticatorSelection)

      if (platform === 'android') {
        assert.deepEqual(request.excludeCredentials, [{ id: 'old-1', type: 'public-key' }])
      } else {
        assert.deepEqual(request.excludeCredentials, registrationChallenge.excludeCredentials)
      }
    })

    it(`omits exclude credentials when ${platform} registration does not list any`, async () => {
      const { excludeCredentials, ...challenge } = registrationChallenge
      const signer = await loadSigner(platform)
      await signer.create(challenge)

      assert.equal(recordedCreates()[0].excludeCredentials, undefined)
      assert.equal(recordedCreates()[0].user.id, encodedUserId)
    })

    it(`uses a configured timeout when registering on ${platform}`, async () => {
      const signer = await loadSigner(platform, 15000)
      await signer.create(registrationChallenge)

      assert.equal(recordedCreates()[0].timeout, 15000)
    })

    it(`maps a cancelled ${platform} registration prompt to DfnsError`, async () => {
      const signer = await loadSigner(platform)
      globals().__dfnsPasskeyError = cancelledPrompt

      await assert.rejects(signer.create(registrationChallenge), assertCancelled)
    })

    it(`registers on ${platform} after the user cancels`, async () => {
      const signer = await loadSigner(platform)
      globals().__dfnsPasskeyError = cancelledPrompt
      await assert.rejects(signer.create(registrationChallenge), assertCancelled)

      globals().__dfnsPasskeyError = undefined
      const created = await signer.create(registrationChallenge)

      assert.equal(created.credentialInfo.credId, 'cred-created')
      assert.equal(recordedCreates().length, 2)
    })

    it(`preserves a DfnsError thrown by the native registration prompt on ${platform}`, async () => {
      const signer = await loadSigner(platform)
      globals().__dfnsPasskeyError = 'dfns'

      await assert.rejects(signer.create(registrationChallenge), assertPreservedDfnsError)
    })
  }
})

describe('PasskeysSigner', () => {
  it('rejects an unsupported platform', async () => {
    globals().__dfnsPlatform = 'windows'
    globals().__dfnsPasskeyError = undefined
    const loaded = await loadModule()

    assert.throws(() => new loaded.PasskeysSigner({ relyingParty }), (err: unknown) => {
      const failure = err as { name?: string; message?: string }
      assert.equal(failure.name, 'DfnsError')
      assert.equal(failure.message, 'windows is not supported')
      return true
    })
  })

  it('rejects a signer constructed without a relying party', async () => {
    const loaded = await loadModule()

    for (const platform of ['android', 'ios']) {
      globals().__dfnsPlatform = platform
      assert.throws(
        () => new loaded.PasskeysSigner({ relyingParty: { id: '', name: '' } }),
        (err: unknown) => {
          const failure = err as { name?: string; message?: string }
          assert.equal(failure.name, 'DfnsError')
          assert.match(failure.message ?? '', /Relying party ID and name/)
          return true
        }
      )
    }
  })
})
