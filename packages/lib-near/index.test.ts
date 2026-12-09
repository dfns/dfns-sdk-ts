import assert from 'node:assert/strict'
import { test } from 'node:test'

import { KeyType } from '@near-js/crypto'
import { DfnsApiClient } from '@dfns/sdk'

import { DfnsWallet } from './index'

const PUBLIC_KEY = '11'.repeat(32)

function client(wallet: Record<string, unknown>): DfnsApiClient {
  return {
    wallets: {
      getWallet: async () => wallet,
    },
  } as unknown as DfnsApiClient
}

test('named account public key is the signing key, not the account name', async () => {
  const wallet = await DfnsWallet.init({
    walletId: 'wa-1',
    dfnsClient: client({
      id: 'wa-1',
      status: 'Active',
      network: 'Near',
      address: 'alice.near',
      signingKey: { scheme: 'EdDSA', curve: 'ed25519', publicKey: PUBLIC_KEY },
    }),
  })

  const key = await wallet.getPublicKey()
  assert.equal(Buffer.from(key.data).toString('hex'), PUBLIC_KEY)
  assert.equal(key.keyType, KeyType.ED25519)
})

test('a secp256k1 key is rejected before signing', async () => {
  await assert.rejects(
    () =>
      DfnsWallet.init({
        walletId: 'wa-2',
        dfnsClient: client({
          id: 'wa-2',
          status: 'Active',
          network: 'Near',
          address: 'alice.near',
          signingKey: { scheme: 'ECDSA', curve: 'secp256k1', publicKey: PUBLIC_KEY },
        }),
      }),
    /EdDSA/
  )
})
