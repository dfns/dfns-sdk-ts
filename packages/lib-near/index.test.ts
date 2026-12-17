import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'

import { KeyType, PublicKey } from '@near-js/crypto'
import {
  Signature,
  SignedTransaction,
  actionCreators,
  createTransaction,
  encodeTransaction,
} from '@near-js/transactions'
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

function signedTransfer() {
  const publicKey = new PublicKey({ keyType: KeyType.ED25519, data: Buffer.alloc(32, 1) })
  const transaction = createTransaction(
    'alice.near',
    publicKey,
    'bob.near',
    1n,
    [actionCreators.transfer(1n)],
    Buffer.alloc(32, 2)
  )
  const signed = new SignedTransaction({
    transaction,
    signature: new Signature({ keyType: KeyType.ED25519, data: Buffer.alloc(64, 3) }),
  })
  return signed
}

test('signTransaction returns the raw sha256 of the transaction', async () => {
  const DfnsWallet = await walletClass
  const signed = signedTransfer()
  const signedHex = Buffer.from(signed.encode()).toString('hex')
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
        generateSignature: async () => ({
          status: 'Signed',
          signature: { encoded: 'ab'.repeat(64) },
          signedData: signedHex,
        }),
      },
    },
  })

  const [txHash, signedTransaction] = await wallet.signTransaction(signed.transaction)
  const expected = Buffer.from(sha256(encodeTransaction(signedTransaction.transaction)))

  assert.equal(Buffer.from(txHash).length, 32)
  assert.equal(Buffer.from(txHash).toString('hex'), expected.toString('hex'))
})

process.on('exit', () => {
  rmSync(outdir, { recursive: true, force: true })
})
