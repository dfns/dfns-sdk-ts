/* eslint-disable @typescript-eslint/no-unused-vars */
import { DfnsApiClient, DfnsError } from '@dfns/sdk'
import { GenerateSignatureResponse } from '@dfns/sdk/types/keys'
import { GetWalletResponse } from '@dfns/sdk/generated/wallets'
import { KeyType, PublicKey } from '@near-js/crypto'
import { SignedMessage, Signer } from '@near-js/signers'
import { Transaction, SignedTransaction, DelegateAction, SignedDelegate, encodeTransaction } from '@near-js/transactions'
import { baseEncode } from '@near-js/utils'
import { sha256 } from '@noble/hashes/sha2'

export const hexToBuffer = (hex: string): Buffer => {
  return Buffer.from(stripHexPrefix(hex), 'hex')
}

const stripHexPrefix = (hex: string): string => {
  return hex.replace(/^0x/, '')
}

// NEP-413 tag. The payload starts with this u32 so it cannot be read as a transaction.
const NEP413_TAG = 2 ** 31 + 413

const writeU32 = (value: number): Buffer => {
  const buf = Buffer.alloc(4)
  buf.writeUInt32LE(value, 0)
  return buf
}

const writeBorshString = (value: string): Buffer => {
  const bytes = Buffer.from(value, 'utf8')
  return Buffer.concat([writeU32(bytes.length), bytes])
}

const serializeNep413 = (message: string, nonce: Uint8Array, recipient: string, callbackUrl?: string): Uint8Array => {
  const parts = [writeU32(NEP413_TAG), writeBorshString(message), Buffer.from(nonce), writeBorshString(recipient)]
  if (callbackUrl === undefined) {
    parts.push(Buffer.from([0]))
  } else {
    parts.push(Buffer.from([1]), writeBorshString(callbackUrl))
  }
  return Buffer.concat(parts)
}

export type DfnsWalletOptions = {
  walletId: string
  dfnsClient: DfnsApiClient
}

type WalletMetadata = GetWalletResponse

const assertSigned = (response: GenerateSignatureResponse) => {
  if (response.status === 'Failed') {
    throw new DfnsError(-1, 'signing failed', response)
  } else if (response.status !== 'Signed') {
    throw new DfnsError(
      -1,
      'cannot complete signing synchronously because this wallet action requires policy approval',
      response
    )
  } else if (!response.signature || !response.signature.encoded) {
    throw new DfnsError(-1, 'signature missing', response)
  }
}

export class DfnsWallet implements Signer {
  private readonly dfnsClient: DfnsApiClient
  public static supportedNetworks: string[] = ['Near', 'NearTestnet']

  private constructor(private metadata: WalletMetadata, options: DfnsWalletOptions) {
    this.dfnsClient = options.dfnsClient
  }

  async getPublicKey(): Promise<PublicKey> {
    return new PublicKey({
      keyType: KeyType.ED25519,
      data: hexToBuffer(this.metadata.signingKey.publicKey),
    })
  }

  public get address(): string {
    if (!this.metadata.address) {
      throw new DfnsError(-1, 'wallet address missing from metadata')
    }
    return this.metadata.address
  }

  public get publicKeyHex(): string {
    return this.metadata.signingKey.publicKey
  }

  async signNep413Message(
    message: string,
    accountId: string,
    recipient: string,
    nonce: Uint8Array,
    callbackUrl?: string
  ): Promise<SignedMessage> {
    if (nonce.length !== 32) {
      throw new Error('Nonce must be exactly 32 bytes long')
    }

    const hash = sha256(serializeNep413(message, nonce, recipient, callbackUrl))
    const res = await this.dfnsClient.keys.generateSignature({
      keyId: this.metadata.signingKey.id,
      body: {
        kind: 'Hash',
        hash: '0x' + Buffer.from(hash).toString('hex'),
        network: this.metadata.network,
      },
    })

    assertSigned(res)

    return {
      accountId,
      publicKey: await this.getPublicKey(),
      signature: hexToBuffer(res.signature!.encoded!),
    }
  }
  async signTransaction(transaction: Transaction): Promise<[Uint8Array, SignedTransaction]> {
    const res = await this.dfnsClient.keys.generateSignature({
      keyId: this.metadata.signingKey.id,
      body: {
        kind: 'Transaction',
        transaction: '0x' + Buffer.from(transaction.encode()).toString('hex'),
        network: this.metadata.network,
      },
    })

    assertSigned(res)
    if (!res.signedData) {
      throw new DfnsError(-1, 'signedData missing', res)
    }

    const signedTransaction = SignedTransaction.decode(hexToBuffer(res.signedData))
    const txHash = baseEncode(sha256(encodeTransaction(signedTransaction.transaction)))

    return [
      hexToBuffer(txHash),
      signedTransaction,
    ]
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  signDelegateAction(_delegateAction: DelegateAction): Promise<[Uint8Array, SignedDelegate]> {
    throw new Error('Method not implemented.')
  }

  public static async init(options: DfnsWalletOptions) {
    const { walletId, dfnsClient } = options
    const res = await dfnsClient.wallets.getWallet({ walletId })

    if (res.status !== 'Active') {
      throw new DfnsError(-1, 'wallet not active', { walletId, status: res.status })
    }

    if (!DfnsWallet.supportedNetworks.includes(res.network)) {
      throw new DfnsError(-1, 'wallet is not bound to a Near compatible network', {
        walletId,
        network: res.network,
      })
    }

    if (!res.address) {
      throw new DfnsError(-1, 'wallet address missing', { walletId })
    }

    const { scheme, curve } = res.signingKey
    if (scheme !== 'EdDSA') {
      throw new DfnsError(-1, 'key scheme is not EdDSA', { walletId, scheme })
    }
    if (curve !== 'ed25519') {
      throw new DfnsError(-1, 'key curve is not ed25519', { walletId, curve })
    }

    return new DfnsWallet(res, options)
  }
}
