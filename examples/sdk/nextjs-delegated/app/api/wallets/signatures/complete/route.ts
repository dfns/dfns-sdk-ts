import { NextRequest, NextResponse } from 'next/server'

import { delegatedClient } from '../../../clients'

export const POST = async (request: NextRequest) => {
  const { authToken, walletId, requestBody, signedChallenge } = await request.json()
  const client = delegatedClient(authToken)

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

  return NextResponse.json(signature)
}
