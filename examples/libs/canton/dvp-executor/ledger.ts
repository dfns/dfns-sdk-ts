import { DfnsApiClient } from '@dfns/sdk'
import { AsymmetricKeySigner } from '@dfns/sdk-keysigner'
import * as dotenv from 'dotenv'

dotenv.config()

export const env = (key: string) => {
  const value = process.env[key]
  if (!value) {
    throw new Error(`Missing env var ${key}`)
  }
  return value
}

export const dfns = new DfnsApiClient({
  orgId: env('DFNS_ORG_ID'),
  authToken: env('DFNS_AUTH_TOKEN'),
  baseUrl: env('DFNS_API_URL'),
  signer: new AsymmetricKeySigner({ credId: env('DFNS_CRED_ID'), privateKey: env('DFNS_PRIVATE_KEY') }),
})

export const EMPTY_META = { values: {} }

export const EMPTY_EXTRA_ARGS = { context: { values: {} }, meta: EMPTY_META }

export const withContext = (args: object, context: { values?: unknown }) => ({
  ...args,
  extraArgs: { context: { ...context, values: context.values ?? {} }, meta: EMPTY_META },
})

export const reasonExtraArgs = (reason: string) => ({
  context: { values: {} },
  meta: { values: { 'splice.lfdecentralizedtrust.org/reason': reason } },
})

export type Wallet = { id: string; party: string; name: string }

const loadWallet = async (walletId: string, name: string): Promise<Wallet> => {
  const wallet = await dfns.wallets.getWallet({ walletId })
  if (!wallet.address) {
    throw new Error(`The ${name} wallet ${walletId} has no Canton party yet: activate it first`)
  }
  return { id: wallet.id, name, party: wallet.address }
}

export const loadWallets = () =>
  Promise.all([
    loadWallet(env('EXECUTOR_WALLET_ID'), 'executor'),
    loadWallet(env('PARTY_A_WALLET_ID'), 'party A'),
    loadWallet(env('PARTY_B_WALLET_ID'), 'party B'),
  ])

export type Leg = { registryUrl: string; admin: string; instrumentId: string; amount: string }

export const loadLeg = async (prefix: 'LEG_A' | 'LEG_B'): Promise<Leg> => {
  const registryUrl = env(`${prefix}_REGISTRY_URL`)
  const info = await registryCall<{ adminId: string }>(registryUrl, '/registry/metadata/v1/info', 'GET')
  return { admin: info.adminId, amount: env(`${prefix}_AMOUNT`), instrumentId: env(`${prefix}_INSTRUMENT_ID`), registryUrl }
}

export const registryCall = async <T>(
  registryUrl: string,
  path: string,
  method: 'GET' | 'POST' = 'POST',
  body: unknown = { excludeDebugFields: true }
): Promise<T> => {
  const response = await fetch(`${registryUrl}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    method,
    ...(method === 'POST' ? { body: JSON.stringify(body) } : {}),
  })
  if (!response.ok) {
    throw new Error(`Registry ${path} failed (${response.status}): ${await response.text()}`)
  }
  return response.json() as Promise<T>
}

export type DisclosedContract = { contractId: string; createdEventBlob: string; synchronizerId?: string }

export type ChoiceContext = { choiceContextData?: { values?: unknown }; disclosedContracts?: DisclosedContract[] }

export type FactoryResponse = { factoryId?: string; choiceContext?: ChoiceContext; error?: string }

const ledgerApi = (wallet: Wallet, requestMethod: 'GET' | 'POST', resource: string, body?: unknown) =>
  dfns.wallets.cantonLedgerApiProxy({ walletId: wallet.id, body: { requestMethod, resource, body } })

type CreatedEvent = {
  contractId: string
  createArgument?: unknown
  createdEventBlob?: string
  interfaceViews?: { viewValue: unknown }[]
}

type ActiveContractEntry = {
  contractEntry?: { JsActiveContract?: { createdEvent?: CreatedEvent; synchronizerId?: string } }
}

const activeContracts = async (wallet: Wallet, identifierFilter: unknown) => {
  const { offset } = (await ledgerApi(wallet, 'GET', '/v2/state/ledger-end')) as { offset: number }
  const entries = (await ledgerApi(wallet, 'POST', '/v2/state/active-contracts', {
    activeAtOffset: offset,
    eventFormat: { filtersByParty: { [wallet.party]: { cumulative: [{ identifierFilter }] } }, verbose: false },
  })) as ActiveContractEntry[]
  return entries.flatMap(({ contractEntry }) => {
    const active = contractEntry?.JsActiveContract
    return active?.createdEvent ? [{ ...active.createdEvent, synchronizerId: active.synchronizerId }] : []
  })
}

export type TemplateContract<T> = { contractId: string; args: T }

export const readTemplate = async <T>(wallet: Wallet, templateId: string): Promise<TemplateContract<T>[]> => {
  const contracts = await activeContracts(wallet, {
    TemplateFilter: { value: { includeCreatedEventBlob: false, templateId } },
  })
  return contracts.map(({ contractId, createArgument }) => ({ args: createArgument as T, contractId }))
}

export type InterfaceContract<T> = { contractId: string; view: T; createdEventBlob?: string; synchronizerId?: string }

export const readInterface = async <T>(wallet: Wallet, interfaceId: string): Promise<InterfaceContract<T>[]> => {
  const contracts = await activeContracts(wallet, {
    InterfaceFilter: { value: { includeCreatedEventBlob: true, includeInterfaceView: true, interfaceId } },
  })
  return contracts.flatMap(({ contractId, createdEventBlob, interfaceViews, synchronizerId }) =>
    interfaceViews?.[0] ? [{ contractId, createdEventBlob, synchronizerId, view: interfaceViews[0].viewValue as T }] : []
  )
}

export const disclose = (
  registryContracts: DisclosedContract[],
  contracts: { contractId: string; createdEventBlob?: string; synchronizerId?: string }[]
) => {
  const disclosed = new Map(registryContracts.map((contract) => [contract.contractId, contract]))
  for (const { contractId, createdEventBlob, synchronizerId } of contracts) {
    if (createdEventBlob) {
      disclosed.set(contractId, { contractId, createdEventBlob, ...(synchronizerId ? { synchronizerId } : {}) })
    }
  }
  return [...disclosed.values()]
}

const isOnLedger = async (wallet: Wallet, updateId: string) => {
  try {
    await ledgerApi(wallet, 'POST', '/v2/updates/update-by-id', {
      updateFormat: {
        includeTransactions: {
          eventFormat: { filtersByParty: { [wallet.party]: { cumulative: [] } }, verbose: false },
          transactionShape: 'TRANSACTION_SHAPE_ACS_DELTA',
        },
      },
      updateId,
    })
    return true
  } catch {
    return false
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const submit = async (wallet: Wallet, commands: unknown[], disclosedContracts: unknown[] = []) => {
  const { id } = await dfns.wallets.signAndBroadcastTransaction({
    walletId: wallet.id,
    body: { kind: 'Transaction', transaction: { commands, disclosedContracts } },
  })
  for (let i = 0; i < 180; i++) {
    const tx = await dfns.wallets.getTransaction({ walletId: wallet.id, transactionId: id })
    if (tx.status === 'Failed' || tx.status === 'Rejected') {
      throw new Error(`Transaction ${id} ${tx.status}: ${tx.reason ?? 'no reason given'}`)
    }
    if (tx.txHash && (tx.status === 'Confirmed' || (await isOnLedger(wallet, tx.txHash)))) {
      console.log(`  ${wallet.name}: transaction ${id}, update ${tx.txHash}`)
      return tx.txHash
    }
    await sleep(2000)
  }
  throw new Error(`Transaction ${id} did not reach the ledger within 6 minutes`)
}

export const requestedAt = (settlementRequestedAt: string) =>
  new Date(Math.max(Date.parse(settlementRequestedAt), Date.now() - 60_000)).toISOString()
