import { DfnsApiClient } from '@dfns/sdk'
import { newWalletExportContext } from '@dfns/sdk-keyexport-utils-nodejs'
import { AsymmetricKeySigner } from '@dfns/sdk-keysigner'
import dotenv from 'dotenv'

dotenv.config()

const requestSigner = new AsymmetricKeySigner({
  credId: process.env.DFNS_CRED_ID!,
  privateKey: process.env.DFNS_PRIVATE_KEY!,
})

const dfnsApi = new DfnsApiClient({
  orgId: process.env.DFNS_ORG_ID!,
  authToken: process.env.DFNS_AUTH_TOKEN!,
  baseUrl: process.env.DFNS_API_URL!,
  signer: requestSigner,
})

const main = async () => {
  // 1. Update the key ID you want to export
  const KEY_ID_TO_EXPORT = 'key-xxxxx-xxxxx-xxxxxxxxxxxxxxxx'

  // 2. This creates an "export context". Under the hood, it creates an encryption key to start key export, so that the private key shares are transmitted back to you securely.
  const ctx = newWalletExportContext()

  // 3. This is the API call exporting all key shares (encrypted) of the key
  try {
    const exportedKey = await dfnsApi.keys.exportKey({
      keyId: KEY_ID_TO_EXPORT,
      body: ctx.getConf(),
    })

    // 4. This decrypts the key shares and reconstructs the private key, from the encrypted key shares.
    const exportedPrivateKey = ctx.recoverSecretKey(exportedKey)

    console.log('🥳 Exported private key:', Buffer.from(exportedPrivateKey).toString('hex'))
  } catch (error) {
    console.log((error as any).toString())
  }
}

main()
