/* eslint @typescript-eslint/no-unused-vars: 0 */

import { DfnsApiClientOptions } from '../../types/generic'
import { simpleFetch } from '../../utils/fetch'
import { userActionFetch } from '../../utils/userActionFetch'
import { buildPathAndQuery } from '../../utils/url'
import * as T from './types'

export class VerifiedAssetsClient {
  constructor(private apiOptions: DfnsApiClientOptions) {}

  async createVerifiedAsset(request: T.CreateVerifiedAssetRequest): Promise<T.CreateVerifiedAssetResponse> {
    const path = buildPathAndQuery('/wallets/verified-assets', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'POST',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deleteVerifiedAsset(request: T.DeleteVerifiedAssetRequest): Promise<T.DeleteVerifiedAssetResponse> {
    const path = buildPathAndQuery('/wallets/verified-assets/:verifiedAssetId', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'DELETE',
      body: {},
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
