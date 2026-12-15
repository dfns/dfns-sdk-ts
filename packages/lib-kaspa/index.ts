import { DfnsApiClient, DfnsError } from '@dfns/sdk'
import { GenerateSignatureResponse } from '@dfns/sdk/types/keys'
import { GetWalletResponse } from '@dfns/sdk/types/wallets'
import { Transaction, TransactionInput, TransactionOutpoint, TransactionOutput } from '@dfns/kaspa-wasm'

export type DfnsWalletOptions = {
  walletId: string
  dfnsClient: DfnsApiClient
}

type WalletMetadata = GetWalletResponse

const toSafeNumber = (value: bigint | number, field: string): number => {
  const normalized = Number(value)
  if (!Number.isSafeInteger(normalized)) {
    throw new DfnsError(-1, `${field} exceeds JavaScript safe integer range`, { value: value.toString() })
  }

  return normalized
}

export const transactionToSubmitRequest = (transaction: Transaction): any => {
  return {
    transaction: {
      version: transaction.version,
      inputs: transaction.inputs.map((input: TransactionInput) => {
        const previousOutpoint = input.previousOutpoint as TransactionOutpoint
        return {
          previousOutpoint: {
            transactionId: previousOutpoint.transactionId,
            index: previousOutpoint.index,
          },
          signatureScript: input.signatureScript,
          sequence: toSafeNumber(input.sequence, 'sequence'),
          sigOpCount: input.sigOpCount,
        }
      }),
      outputs: transaction.outputs.map((output: TransactionOutput) => ({
        amount: toSafeNumber(output.value, 'amount'),
        scriptPublicKey: {
          version: 0,
          scriptPublicKey: output.scriptPublicKey.script,
        },
      })),
      lockTime: toSafeNumber(transaction.lock_time, 'lockTime'),
      subnetworkId: transaction.subnetworkId,
    },
    allowOrphan: true,
  }
}

const stripHexPrefix = (hex: string): string => {
  return hex.replace(/^0x/, '')
}

const assertSigned = (res: GenerateSignatureResponse) => {
  if (res.status === 'Failed') {
    throw new DfnsError(-1, 'signing failed', res)
  } else if (res.status !== 'Signed') {
    throw new DfnsError(
      -1,
      'cannot complete signing synchronously because this wallet action requires policy approval',
      res
    )
  }
}

export class DfnsWallet {
  private readonly dfnsClient: DfnsApiClient

  private constructor(private metadata: WalletMetadata, options: DfnsWalletOptions) {
    this.dfnsClient = options.dfnsClient
  }

  public static async init(options: DfnsWalletOptions) {
    const { walletId, dfnsClient } = options
    const res = await dfnsClient.wallets.getWallet({ walletId })

    if (res.status !== 'Active') {
      throw new DfnsError(-1, 'wallet not active', { walletId, status: res.status })
    }

    if (res.network !== 'Kaspa') {
      throw new DfnsError(-1, 'wallet is not bound to Kaspa', {
        walletId,
        network: res.network,
      })
    }

    return new DfnsWallet(res, options)
  }

  public get address(): string {
    return this.metadata.address!
  }

  public get publicKey(): string {
    return this.metadata.signingKey.publicKey!
  }

  public decodeHexTransaction(tx: string): Transaction {
    return Transaction.deserializeFromJSON(Buffer.from(stripHexPrefix(tx), 'hex').toString())
  }

  public encodeTransaction(tx: Transaction): string {
    return Buffer.from(tx.serializeToJSON()).toString('hex')
  }

  public async sign(transaction: Transaction): Promise<Transaction> {
    const res = await this.dfnsClient.keys.generateSignature({
      keyId: this.metadata.signingKey.id,
      body: {
        kind: 'Psbt',
        psbt: `0x${this.encodeTransaction(transaction)}`,
        network: this.metadata.network,
      },
    })

    assertSigned(res)
    if (!res.signedData) {
      throw new DfnsError(-1, 'signature missing', res)
    }

    return this.decodeHexTransaction(res.signedData)
  }

  public async signHash(hash: string): Promise<string> {
    const res = await this.dfnsClient.keys.generateSignature({
      keyId: this.metadata.signingKey.id,
      body: {
        kind: 'Hash',
        hash,
        network: this.metadata.network,
      },
    })

    assertSigned(res)
    if (!res.signedData) {
      throw new DfnsError(-1, 'signature missing', res)
    }

    return res.signedData
  }
}
