import { GenerateSignatureBody } from '@dfns/sdk/generated/keys'
import { Request, Response } from 'express'

import { delegatedClient } from '../clients'

export const listWallets = async (req: Request, res: Response) => {
  const { authToken } = req.body
  const client = delegatedClient(process.env.DFNS_ORG_ID!, authToken)

  const wallets = await client.wallets.listWallets({})
  res.json(wallets)
}

export const generateSignatureInit = async (req: Request, res: Response) => {
  const { authToken, walletId, message } = req.body
  const client = delegatedClient(process.env.DFNS_ORG_ID!, authToken)

  // A wallet signs with its signing key, on the wallet's network.
  const wallet = await client.wallets.getWallet({ walletId })
  const body = {
    kind: 'Message',
    message: Buffer.from(message, 'utf-8').toString('hex'),
    network: wallet.network,
  } as GenerateSignatureBody
  const challenge = await client.keys.generateSignatureInit({ keyId: wallet.signingKey.id, body })

  console.debug(challenge)

  // The exact request body is needed to complete the signature action. You can
  // choose the approach to maintain the state. In the example, it is simply passed
  // back in the response, and included in the generateSignatureComplete request.
  res.json({
    requestBody: body,
    challenge,
  })
}

export const generateSignatureComplete = async (req: Request, res: Response) => {
  const { authToken, walletId, requestBody, signedChallenge } = req.body
  const client = delegatedClient(process.env.DFNS_ORG_ID!, authToken)

  // Use the original request body payload to complete the action.
  const wallet = await client.wallets.getWallet({ walletId })
  const signature = await client.keys.generateSignatureComplete(
    {
      keyId: wallet.signingKey.id,
      body: requestBody,
    },
    signedChallenge
  )

  console.debug(signature)

  res.json(signature)
}
