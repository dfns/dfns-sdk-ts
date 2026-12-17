import { BaseAuthApi, SignUserActionChallengeRequest, UserActionChallengeResponse } from '../../baseAuthApi'
import { DfnsDelegatedApiClientOptions } from '../../dfnsDelegatedApiClient'
import { simpleFetch } from '../../utils/fetch'
import { buildPathAndQuery } from '../../utils/url'
import * as T from './types'

export class DelegatedVerifiedAssetsClient {
  constructor(private apiOptions: DfnsDelegatedApiClientOptions) {}

  async createVerifiedAssetInit(request: T.CreateVerifiedAssetRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/wallets/verified-assets', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createVerifiedAssetComplete(
    request: T.CreateVerifiedAssetRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateVerifiedAssetResponse> {
    const path = buildPathAndQuery('/wallets/verified-assets', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deleteVerifiedAssetInit(request: T.DeleteVerifiedAssetRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/wallets/verified-assets/:verifiedAssetId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deleteVerifiedAssetComplete(
    request: T.DeleteVerifiedAssetRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeleteVerifiedAssetResponse> {
    const path = buildPathAndQuery('/wallets/verified-assets/:verifiedAssetId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listVerifiedAssets(request?: T.ListVerifiedAssetsRequest): Promise<T.ListVerifiedAssetsResponse> {
    const path = buildPathAndQuery('/wallets/verified-assets', {
      path: request ?? {},
      query: request?.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }
}
