import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'

import * as esbuild from 'esbuild'

const require = createRequire(import.meta.url)
const entry = path.resolve('packages/lib-meshsdk/index.ts')
const outdir = path.resolve('packages/lib-meshsdk/.test-build')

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

test('signTxs signs each transaction in order', async () => {
  const DfnsWallet = await walletClass
  const calls = []
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: {
      wallets: {
        getWallet: async () => ({
          id: 'wa-1',
          status: 'Active',
          network: 'Cardano',
          address: 'addr1',
          signingKey: { id: 'key-1', publicKey: 'aa' },
        }),
      },
      keys: {
        generateSignature: async (request) => {
          calls.push(request)
          return { status: 'Signed', signedData: 'signed-' + request.body.transaction }
        },
      },
    },
  })

  const signed = await wallet.signTxs(['aa', 'bb'], true)

  assert.deepEqual(
    calls.map((call) => call.body),
    [
      { kind: 'Transaction', transaction: '0xaa', network: 'Cardano' },
      { kind: 'Transaction', transaction: '0xbb', network: 'Cardano' },
    ]
  )
  assert.deepEqual(calls.map((call) => call.keyId), ['key-1', 'key-1'])
  assert.deepEqual(signed, ['signed-0xaa', 'signed-0xbb'])
})

test('signTxs with no transactions does not call the API', async () => {
  const DfnsWallet = await walletClass
  let called = false
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: {
      wallets: {
        getWallet: async () => ({
          id: 'wa-1',
          status: 'Active',
          network: 'Cardano',
          address: 'addr1',
          signingKey: { id: 'key-1', publicKey: 'aa' },
        }),
      },
      keys: {
        generateSignature: async () => {
          called = true
          return { status: 'Signed', signedData: 'nope' }
        },
      },
    },
  })

  assert.deepEqual(await wallet.signTxs([]), [])
  assert.equal(called, false)
})

process.on('exit', () => {
  rmSync(outdir, { recursive: true, force: true })
})
