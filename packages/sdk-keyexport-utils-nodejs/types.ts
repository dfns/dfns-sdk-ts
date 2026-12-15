import { ExportKeyRequest } from '@dfns/sdk/types/keys'

type KeyProtocol = ExportKeyRequest['body']['supportedSchemes'][number]['protocol']
type KeyCurve = ExportKeyRequest['body']['supportedSchemes'][number]['curve']

export type WalletExportConfig = {
  encryptionKey: string
  supportedSchemes: {
    protocol: KeyProtocol
    curve: KeyCurve
  }[]
}

export type RecoverSecretKeyParams = {
  minSigners: number
  publicKey: string
  protocol: KeyProtocol
  curve: KeyCurve
  encryptedKeyShares: {
    signerId: string
    encryptedKeyShare: string
  }[]
}
