import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'

import { KeyType } from '@near-js/crypto'
import * as esbuild from 'esbuild'

const require = createRequire(import.meta.url)
const PUBLIC_KEY = '11'.repeat(32)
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

function client(signingKey) {
  return {
    wallets: {
      getWallet: async () => ({
        id: 'wa-1',
        status: 'Active',
        network: 'Near',
        address: 'alice.near',
        signingKey,
      }),
    },
  }
}

test('named account public key is the signing key, not the account name', async () => {
  const DfnsWallet = await walletClass
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client({ scheme: 'EdDSA', curve: 'ed25519', publicKey: PUBLIC_KEY }),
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

process.on('exit', () => {
  rmSync(outdir, { recursive: true, force: true })
})
