import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'

import { sha256 } from '@noble/hashes/sha2'
import { KeyType } from '@near-js/crypto'
import * as esbuild from 'esbuild'

const require = createRequire(import.meta.url)
const { serialize } = createRequire(require.resolve('@near-js/signers'))('borsh')

const PUBLIC_KEY = '11'.repeat(32)
const SIGNATURE = 'ab'.repeat(64)
const NEP413_TAG = 2 ** 31 + 413

const nep413Schema = {
  struct: {
    message: 'string',
    nonce: { array: { type: 'u8', len: 32 } },
    recipient: 'string',
    callbackUrl: { option: 'string' },
  },
}

const entry = path.resolve('packages/lib-near/index.ts')
const outdir = path.resolve('packages/lib-near/.test-build')

async function bundleWallet() {
  rmSync(outdir, { recursive: true, force: true })
  const outfile = path.join(outdir, 'wallet.cjs')
  await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    outfile,
    packages: 'external',
    plugins: [
      {
        name: 'dfns-sdk-stub',
        setup(build) {
          build.onResolve({ filter: /^@dfns\/sdk(\/.*)?$/ }, (args) => ({
            path: args.path,
            namespace: 'dfns-sdk-stub',
          }))
          build.onLoad({ filter: /.*/, namespace: 'dfns-sdk-stub' }, () => ({
            loader: 'js',
            contents: `
              export class DfnsError extends Error {
                constructor(code, message, context) {
                  super(message)
                  this.code = code
                  this.context = context
                }
              }
              export class DfnsApiClient {}
            `,
          }))
        },
      },
    ],
  })
  return require(outfile).DfnsWallet
}

const walletClass = bundleWallet()

function walletRecord(signingKey) {
  return {
    id: 'wa-1',
    status: 'Active',
    network: 'Near',
    address: 'alice.near',
    signingKey,
  }
}

function client(signingKey, generateSignature) {
  return {
    wallets: {
      getWallet: async () => walletRecord(signingKey),
    },
    keys: { generateSignature },
  }
}

const ed25519 = { id: 'key-1', scheme: 'EdDSA', curve: 'ed25519', publicKey: PUBLIC_KEY }

function expectedHash(message, nonce, recipient, callbackUrl) {
  const prefix = Buffer.from(serialize('u32', NEP413_TAG))
  const body = Buffer.from(
    serialize(nep413Schema, { message, nonce, recipient, callbackUrl })
  )
  return Buffer.from(sha256(Buffer.concat([prefix, body]))).toString('hex')
}

test('named account public key is the signing key, not the account name', async () => {
  const DfnsWallet = await walletClass
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client(ed25519),
  })

  const key = await wallet.getPublicKey()
  assert.equal(Buffer.from(key.data).toString('hex'), PUBLIC_KEY)
  assert.equal(key.keyType, KeyType.ED25519)
  assert.notEqual(Buffer.from(key.data).toString('hex'), Buffer.from('alice.near', 'hex').toString('hex'))
})

test('a secp256k1 key is rejected before signing', async () => {
  const DfnsWallet = await walletClass
  await assert.rejects(
    () =>
      DfnsWallet.init({
        walletId: 'wa-2',
        dfnsClient: client({ scheme: 'ECDSA', curve: 'secp256k1', publicKey: PUBLIC_KEY }),
      }),
    /EdDSA/
  )
})

test('signNep413Message signs the borsh payload hash and returns the signing key', async () => {
  const DfnsWallet = await walletClass
  const calls = []
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client(ed25519, async (request) => {
      calls.push(request)
      return { status: 'Signed', signature: { encoded: SIGNATURE } }
    }),
  })

  const nonce = Uint8Array.from({ length: 32 }, (_, i) => i)
  const signed = await wallet.signNep413Message('hi', 'alice.near', 'myapp.com', nonce, 'myapp.com/callback')

  assert.equal(calls.length, 1)
  assert.equal(calls[0].keyId, 'key-1')
  assert.equal(calls[0].body.network, 'Near')
  assert.equal(calls[0].body.kind, 'Hash')
  assert.equal(calls[0].body.hash, '0x' + expectedHash('hi', nonce, 'myapp.com', 'myapp.com/callback'))
  assert.equal(signed.accountId, 'alice.near')
  assert.equal(Buffer.from(signed.publicKey.data).toString('hex'), PUBLIC_KEY)
  assert.equal(Buffer.from(signed.signature).toString('hex'), SIGNATURE)
})

test('signNep413Message omits callbackUrl as a borsh none', async () => {
  const DfnsWallet = await walletClass
  const calls = []
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client(ed25519, async (request) => {
      calls.push(request)
      return { status: 'Signed', signature: { encoded: SIGNATURE } }
    }),
  })

  const nonce = Uint8Array.from({ length: 32 }, () => 7)
  await wallet.signNep413Message('ping', 'alice.near', 'app.near', nonce)

  const withCallback = expectedHash('ping', nonce, 'app.near', 'https://app.near/cb')
  const withoutCallback = expectedHash('ping', nonce, 'app.near', undefined)
  assert.notEqual(withCallback, withoutCallback)
  assert.equal(calls[0].body.hash, '0x' + withoutCallback)
})

test('signNep413Message rejects a nonce that is not 32 bytes', async () => {
  const DfnsWallet = await walletClass
  let called = false
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client(ed25519, async () => {
      called = true
      return { status: 'Signed', signature: { encoded: SIGNATURE } }
    }),
  })

  await assert.rejects(
    () => wallet.signNep413Message('hi', 'alice.near', 'myapp.com', new Uint8Array(31)),
    /32 bytes/
  )
  assert.equal(called, false)
})

test('signNep413Message does not return a signature while policy approval is pending', async () => {
  const DfnsWallet = await walletClass
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client(ed25519, async () => ({ status: 'Pending', signature: { encoded: SIGNATURE } })),
  })

  await assert.rejects(
    () => wallet.signNep413Message('hi', 'alice.near', 'myapp.com', new Uint8Array(32)),
    /policy approval/
  )
})

process.on('exit', () => {
  rmSync(outdir, { recursive: true, force: true })
})
