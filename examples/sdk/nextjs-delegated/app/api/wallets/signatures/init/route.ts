import { GenerateSignatureBody } from '@dfns/sdk/types/keys'
import { NextRequest, NextResponse } from 'next/server'

import { delegatedClient } from '../../../clients'

export const POST = async (request: NextRequest) => {
  const { authToken, walletId, message } = await request.json()
  const client = delegatedClient(authToken)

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
  return NextResponse.json({
    requestBody: body,
    challenge,
  })
}
