import { DfnsApiClient, DfnsError } from '@dfns/sdk'
import { GenerateSignatureResponse } from '@dfns/sdk/types/keys'
import { GetWalletResponse } from '@dfns/sdk/types/wallets'
import { SignedTransaction, Transaction } from '@tronweb3/tronwallet-abstract-adapter'
import { utils } from 'tronweb'


export type DfnsWalletOptions = {
  walletId: string
  dfnsClient: DfnsApiClient
}

type WalletMetadata = GetWalletResponse

const bufferToHex = (buffer: any): string => {
  return `0x${utils.bytes.byteArray2hexStr(buffer).toLowerCase()}`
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
  private readonly dfnsClient

  private constructor(private metadata: WalletMetadata, options: DfnsWalletOptions) {
    this.dfnsClient = options.dfnsClient
  }

  public static async init(options: DfnsWalletOptions) {
    const { walletId, dfnsClient } = options
    const res = await dfnsClient.wallets.getWallet({ walletId })

    if (res.status !== 'Active') {
      throw new DfnsError(-1, 'wallet not active', { walletId, status: res.status })
    }

    if (res.network !== 'Tron' && res.network !== 'TronNile') {
      throw new DfnsError(-1, 'wallet is not bound to Tron or TronNile', { walletId, network: res.network })
    }

    return new DfnsWallet(res, options)
  }

  public get address(): string {
    // Tron-bound wallets will have a tron address
    return this.metadata.address!
  }

  public async signTransaction(transaction: Transaction): Promise<SignedTransaction> {
    const res = await this.dfnsClient.keys.generateSignature({
      keyId: this.metadata.signingKey.id,
      body: {
        kind: 'Transaction',
        transaction: bufferToHex(utils.transaction.txJsonToPb(transaction).serializeBinary()),
        network: this.metadata.network,
      },
    })

    assertSigned(res)
    if (!res.signature?.encoded) {
      throw new DfnsError(-1, 'encoded signature missing', res)
    }

    return {
      ...transaction,
      signature: [res.signature.encoded.replace(/^0x/, '')],
    }
  }

  public async signMessage(message: string): Promise<string> {
    const res = await this.dfnsClient.keys.generateSignature({
      keyId: this.metadata.signingKey.id,
      body: {
        kind: 'Message',
        message: bufferToHex(utils.ethersUtils.toUtf8Bytes(message)),
        network: this.metadata.network,
      },
    })

    assertSigned(res)
    if (!res.signature?.encoded) {
      throw new DfnsError(-1, 'encoded signature missing', res)
    }

    return res.signature.encoded.replace(/^0x/, '')
  }
}
