import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'

import { KeyType, PublicKey } from '@near-js/crypto'
import { DelegateAction, actionCreators, encodeDelegateAction } from '@near-js/transactions'
import { sha256 } from '@noble/hashes/sha2'
import * as esbuild from 'esbuild'

const require = createRequire(import.meta.url)
const entry = path.resolve('packages/lib-near/index.ts')
const outdir = path.resolve('packages/lib-near/.test-build')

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
const SIGNATURE = 'cd'.repeat(64)

function delegateAction() {
  const publicKey = new PublicKey({ keyType: KeyType.ED25519, data: Buffer.alloc(32, 4) })
  return new DelegateAction({
    senderId: 'alice.near',
    receiverId: 'bob.near',
    actions: [actionCreators.transfer(1n)],
    nonce: 1n,
    maxBlockHeight: 100n,
    publicKey,
  })
}

test('signDelegateAction signs the sha256 of the encoded delegate action', async () => {
  const DfnsWallet = await walletClass
  const action = delegateAction()
  const calls = []
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: {
      wallets: {
        getWallet: async () => ({
          id: 'wa-1',
          status: 'Active',
          network: 'Near',
          address: 'alice.near',
          signingKey: { id: 'key-1', scheme: 'EdDSA', curve: 'ed25519', publicKey: '11'.repeat(32) },
        }),
      },
      keys: {
        generateSignature: async (request) => {
          calls.push(request)
          return { status: 'Signed', signature: { encoded: SIGNATURE } }
        },
      },
    },
  })

  const [hash, signed] = await wallet.signDelegateAction(action)
  const expected = Buffer.from(sha256(encodeDelegateAction(action)))

  assert.equal(calls.length, 1)
  assert.equal(calls[0].keyId, 'key-1')
  assert.equal(calls[0].body.kind, 'Hash')
  assert.equal(calls[0].body.hash, '0x' + expected.toString('hex'))
  assert.equal(calls[0].body.network, 'Near')
  assert.equal(Buffer.from(hash).toString('hex'), expected.toString('hex'))
  assert.equal(Buffer.from(signed.signature.data).toString('hex'), SIGNATURE)
  assert.equal(signed.delegateAction, action)
})

process.on('exit', () => {
  rmSync(outdir, { recursive: true, force: true })
})
