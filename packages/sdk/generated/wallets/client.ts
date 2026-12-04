/* eslint @typescript-eslint/no-unused-vars: 0 */

import { DfnsApiClientOptions } from '../../types/generic'
import { simpleFetch } from '../../utils/fetch'
import { userActionFetch } from '../../utils/userActionFetch'
import { buildPathAndQuery } from '../../utils/url'
import * as T from './types'

export class WalletsClient {
  constructor(private apiOptions: DfnsApiClientOptions) {}

  async abortTransaction(request: T.AbortTransactionRequest): Promise<T.AbortTransactionResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transactions/:transactionId/abort', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'PUT',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async abortTransfer(request: T.AbortTransferRequest): Promise<T.AbortTransferResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transfers/:transferId/abort', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'PUT',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async acceptOffer(request: T.AcceptOfferRequest): Promise<T.AcceptOfferResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/offers/:offerId/accept', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'PUT',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async activateWallet(request: T.ActivateWalletRequest): Promise<T.ActivateWalletResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/activate', {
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

  async batchGetWalletAssets(request: T.BatchGetWalletAssetsRequest): Promise<T.BatchGetWalletAssetsResponse> {
    const path = buildPathAndQuery('/wallets/assets/batch-get', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async bulkCreateWallets(request: T.BulkCreateWalletsRequest): Promise<T.BulkCreateWalletsResponse> {
    const path = buildPathAndQuery('/wallets/bulk-create', {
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

  async cancelTransaction(request: T.CancelTransactionRequest): Promise<T.CancelTransactionResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transactions/:transactionId/cancel', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'POST',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async cancelTransfer(request: T.CancelTransferRequest): Promise<T.CancelTransferResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transfers/:transferId/cancel', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'POST',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async cantonLedgerApiProxy(request: T.CantonLedgerApiProxyRequest): Promise<T.CantonLedgerApiProxyResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/canton/ledger-api', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createWallet(request: T.CreateWalletRequest): Promise<T.CreateWalletResponse> {
    const path = buildPathAndQuery('/wallets', {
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

  async delegateWallet(request: T.DelegateWalletRequest): Promise<T.DelegateWalletResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/delegate', {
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

  async exportWallet(request: T.ExportWalletRequest): Promise<T.ExportWalletResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/export', {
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

  async generateSignature(request: T.GenerateSignatureRequest): Promise<T.GenerateSignatureResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/signatures', {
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

  async getBulkWalletJob(request: T.GetBulkWalletJobRequest): Promise<T.GetBulkWalletJobResponse> {
    const path = buildPathAndQuery('/wallets/bulk-create/:jobId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getOffer(request: T.GetOfferRequest): Promise<T.GetOfferResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/offers/:offerId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getSignature(request: T.GetSignatureRequest): Promise<T.GetSignatureResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/signatures/:signatureId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getTransaction(request: T.GetTransactionRequest): Promise<T.GetTransactionResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transactions/:transactionId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getTransfer(request: T.GetTransferRequest): Promise<T.GetTransferResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transfers/:transferId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getWallet(request: T.GetWalletRequest): Promise<T.GetWalletResponse> {
    const path = buildPathAndQuery('/wallets/:walletId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getWalletAssets(request: T.GetWalletAssetsRequest): Promise<T.GetWalletAssetsResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/assets', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getWalletHistory(request: T.GetWalletHistoryRequest): Promise<T.GetWalletHistoryResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/history', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getWalletNfts(request: T.GetWalletNftsRequest): Promise<T.GetWalletNftsResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/nfts', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async importWallet(request: T.ImportWalletRequest): Promise<T.ImportWalletResponse> {
    const path = buildPathAndQuery('/wallets/import', {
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

  async listBulkWalletJobs(request?: T.ListBulkWalletJobsRequest): Promise<T.ListBulkWalletJobsResponse> {
    const path = buildPathAndQuery('/wallets/bulk-create', {
      path: request ?? {},
      query: request?.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listBulkWalletJobWallets(request: T.ListBulkWalletJobWalletsRequest): Promise<T.ListBulkWalletJobWalletsResponse> {
    const path = buildPathAndQuery('/wallets/bulk-create/:jobId/wallets', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listOffers(request: T.ListOffersRequest): Promise<T.ListOffersResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/offers', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listOrgWalletHistory(request?: T.ListOrgWalletHistoryRequest): Promise<T.ListOrgWalletHistoryResponse> {
    const path = buildPathAndQuery('/wallets/all/history', {
      path: request ?? {},
      query: request?.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listSignatures(request: T.ListSignaturesRequest): Promise<T.ListSignaturesResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/signatures', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listTransactions(request: T.ListTransactionsRequest): Promise<T.ListTransactionsResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transactions', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listTransfers(request: T.ListTransfersRequest): Promise<T.ListTransfersResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transfers', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listWallets(request?: T.ListWalletsRequest): Promise<T.ListWalletsResponse> {
    const path = buildPathAndQuery('/wallets', {
      path: request ?? {},
      query: request?.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async rejectOffer(request: T.RejectOfferRequest): Promise<T.RejectOfferResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/offers/:offerId/reject', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'PUT',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async searchWallets(request: T.SearchWalletsRequest): Promise<T.SearchWalletsResponse> {
    const path = buildPathAndQuery('/wallets/search', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async signAndBroadcastTransaction(request: T.SignAndBroadcastTransactionRequest): Promise<T.SignAndBroadcastTransactionResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transactions', {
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

  /** @deprecated, use signAndBroadcastTransaction instead */
  async broadcastTransaction(request: T.SignAndBroadcastTransactionRequest): Promise<T.SignAndBroadcastTransactionResponse> {
    return this.signAndBroadcastTransaction(request)
  }

  async speedUpTransaction(request: T.SpeedUpTransactionRequest): Promise<T.SpeedUpTransactionResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transactions/:transactionId/speed-up', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'POST',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async speedUpTransfer(request: T.SpeedUpTransferRequest): Promise<T.SpeedUpTransferResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transfers/:transferId/speed-up', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'POST',
      body: {},
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async tagWallet(request: T.TagWalletRequest): Promise<T.TagWalletResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/tags', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'PUT',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async transferAsset(request: T.TransferAssetRequest): Promise<T.TransferAssetResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/transfers', {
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

  async untagWallet(request: T.UntagWalletRequest): Promise<T.UntagWalletResponse> {
    const path = buildPathAndQuery('/wallets/:walletId/tags', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'DELETE',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async updateWallet(request: T.UpdateWalletRequest): Promise<T.UpdateWalletResponse> {
    const path = buildPathAndQuery('/wallets/:walletId', {
      path: request ?? {},
      query: {},
    })

    const response = await userActionFetch(path, {
      method: 'PUT',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }
}
