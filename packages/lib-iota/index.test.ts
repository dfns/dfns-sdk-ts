import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'

import { bcs } from '@iota/iota-sdk/bcs'
import { messageWithIntent, parseSerializedSignature } from '@iota/iota-sdk/cryptography'
import { blake2b } from '@noble/hashes/blake2b'
import * as esbuild from 'esbuild'

const require = createRequire(import.meta.url)
const entry = path.resolve('packages/lib-iota/index.ts')
const outdir = path.resolve('packages/lib-iota/.test-build')
const PUBLIC_KEY = '22'.repeat(32)
const SIGNATURE = 'cd'.repeat(64)

async function loadWallet() {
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

const walletClass = loadWallet()

function client(generateSignature) {
  return {
    wallets: {
      getWallet: async () => ({
        id: 'wa-1',
        status: 'Active',
        network: 'Iota',
        address: '0xabc',
        signingKey: { id: 'key-1', scheme: 'EdDSA', curve: 'ed25519', publicKey: PUBLIC_KEY },
      }),
    },
    keys: { generateSignature },
  }
}

test('signPersonalMessage signs the 32-byte intent digest and returns a serialized signature', async () => {
  const DfnsWallet = await walletClass
  const calls = []
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client(async (request) => {
      calls.push(request)
      return { status: 'Signed', signature: { encoded: SIGNATURE } }
    }),
  })

  const payload = new Uint8Array([1, 2, 3])
  const signed = await wallet.signPersonalMessage(payload)
  const intentBytes = bcs.vector(bcs.u8()).serialize(payload).toBytes()
  const digest = Buffer.from(blake2b(messageWithIntent('PersonalMessage', intentBytes), { dkLen: 32 }))

  assert.equal(calls.length, 1)
  assert.equal(calls[0].keyId, 'key-1')
  assert.equal(calls[0].body.kind, 'Hash')
  assert.equal(calls[0].body.hash, '0x' + digest.toString('hex'))
  assert.equal(calls[0].body.network, 'Iota')

  const parsed = parseSerializedSignature(signed.signature)
  assert.equal(parsed.signatureScheme, 'ED25519')
  assert.equal(Buffer.from(parsed.signature).toString('hex'), SIGNATURE)
  assert.equal(Buffer.from(parsed.publicKey).toString('hex'), PUBLIC_KEY)
  assert.equal(signed.bytes, Buffer.from(payload).toString('base64'))
})

test('sign refuses a digest that is not 32 bytes', async () => {
  const DfnsWallet = await walletClass
  let called = false
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client(async () => {
      called = true
      return { status: 'Signed', signature: { encoded: SIGNATURE } }
    }),
  })

  await assert.rejects(() => wallet.sign(new Uint8Array(31)), /32 bytes/)
  assert.equal(called, false)
})

process.on('exit', () => {
  rmSync(outdir, { recursive: true, force: true })
})
