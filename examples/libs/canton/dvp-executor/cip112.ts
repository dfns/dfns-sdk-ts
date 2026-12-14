import { randomUUID } from 'crypto'

import {
  disclose,
  EMPTY_EXTRA_ARGS,
  EMPTY_META,
  env,
  type FactoryResponse,
  loadLeg,
  loadWallets,
  readInterface,
  readTemplate,
  reasonExtraArgs,
  registryCall,
  requestedAt,
  submit,
  type Wallet,
  withContext,
} from './ledger'

const HOLDING_INTERFACE_ID = '#splice-api-token-holding-v2:Splice.Api.Token.HoldingV2:Holding'
const ALLOCATION_INTERFACE_ID = '#splice-api-token-allocation-v2:Splice.Api.Token.AllocationV2:Allocation'
const ALLOCATION_REQUEST_INTERFACE_ID =
  '#splice-api-token-allocation-request-v2:Splice.Api.Token.AllocationRequestV2:AllocationRequest'
const ALLOCATION_FACTORY_INTERFACE_ID =
  '#splice-api-token-allocation-instruction-v2:Splice.Api.Token.AllocationInstructionV2:AllocationFactory'
const SETTLEMENT_FACTORY_INTERFACE_ID = '#splice-api-token-allocation-v2:Splice.Api.Token.AllocationV2:SettlementFactory'

const ALLOCATION_REQUEST_TEMPLATE_ID = `${env('TOKEN_IMPL_CIP112_PACKAGE')}:${env(
  'TOKEN_IMPL_MODULE_PREFIX'
)}.AllocationRequestImpl_v2:AllocationRequestImpl_v2`

const HOUR_MS = 3_600_000

type Account = { owner: string | null; provider: string | null; id: string }

type TransferLegSide = {
  transferLegId: string
  side: 'SenderSide' | 'ReceiverSide'
  otherside: Account
  amount: string
  instrumentId: string
  meta: unknown
}

type AllocationSpecification = {
  admin: string
  authorizer: Account
  transferLegSides: TransferLegSide[]
  settlementDeadline: string | null
  nextIterationFunding: Record<string, string> | null
  committed: boolean
  meta: unknown
}

type SettlementInfo = { executors: string[]; id: string; cid: string | null; meta: unknown }

type AllocationRequestView = {
  settlement: SettlementInfo
  allocations: AllocationSpecification[]
  requestedAt: string
}

type AllocationView = { settlement: SettlementInfo; allocation: AllocationSpecification }

type HoldingView = {
  account: Account
  instrumentId: { admin: string; id: string }
  lock: { expiresAt: string | null } | null
}

type PlannedLeg = { legId: string; sender: Wallet; receiver: Wallet; instrumentId: string; amount: string }

const accountOf = (owner: string): Account => ({ id: '', owner, provider: null })

const exercise = (templateId: string, contractId: string, choice: string, choiceArgument: unknown) => ({
  ExerciseCommand: { choice, choiceArgument, contractId, templateId },
})

const specFor = (party: Wallet, admin: string, legs: PlannedLeg[], deadline: string): AllocationSpecification => ({
  admin,
  authorizer: accountOf(party.party),
  committed: false,
  meta: EMPTY_META,
  nextIterationFunding: null,
  settlementDeadline: deadline,
  transferLegSides: legs
    .filter((leg) => leg.sender === party || leg.receiver === party)
    .map((leg) => ({
      amount: leg.amount,
      instrumentId: leg.instrumentId,
      meta: EMPTY_META,
      otherside: accountOf(leg.sender === party ? leg.receiver.party : leg.sender.party),
      side: leg.sender === party ? 'SenderSide' : 'ReceiverSide',
      transferLegId: leg.legId,
    })),
})

const allocate = async (wallet: Wallet, settlementId: string, registryUrl: string) => {
  const requests = await readInterface<AllocationRequestView>(wallet, ALLOCATION_REQUEST_INTERFACE_ID)
  const request = requests.find(({ view }) => view.settlement.id === settlementId)
  if (!request) {
    throw new Error(`${wallet.name} sees no allocation request for ${settlementId}`)
  }
  const { view } = request
  for (const spec of view.allocations.filter(({ authorizer }) => authorizer.owner === wallet.party)) {
    const sent = spec.transferLegSides.filter(({ side }) => side === 'SenderSide').map((s) => s.instrumentId)
    const inputs =
      sent.length === 0
        ? []
        : (await readInterface<HoldingView>(wallet, HOLDING_INTERFACE_ID)).filter(
            ({ view: h }) =>
              h.account.owner === wallet.party &&
              h.instrumentId.admin === spec.admin &&
              sent.includes(h.instrumentId.id) &&
              (!h.lock || (!!h.lock.expiresAt && new Date(h.lock.expiresAt) <= new Date()))
          )
    if (sent.length > 0 && inputs.length === 0) {
      throw new Error(`${wallet.name} has no unlocked ${sent.join(', ')} holdings to fund the allocation`)
    }

    const choiceArguments = {
      actors: [wallet.party],
      allocation: spec,
      extraArgs: EMPTY_EXTRA_ARGS,
      inputHoldingCids: inputs.map(({ contractId }) => contractId),
      requestedAt: requestedAt(view.requestedAt),
      settlement: view.settlement,
    }
    const registry = await registryCall<FactoryResponse>(
      registryUrl,
      '/registry/allocation-instruction/v2/allocation-factory',
      'POST',
      { choiceArguments, excludeDebugFields: true }
    )
    if (!registry.factoryId) {
      throw new Error(`Registry returned no V2 allocation factory: ${registry.error ?? 'no error given'}`)
    }
    console.log(`${wallet.name} allocates ${spec.transferLegSides.length} leg sides`)
    await submit(
      wallet,
      [
        exercise(
          ALLOCATION_FACTORY_INTERFACE_ID,
          registry.factoryId,
          'AllocationFactory_Allocate',
          withContext(choiceArguments, registry.choiceContext?.choiceContextData ?? {})
        ),
      ],
      disclose(registry.choiceContext?.disclosedContracts ?? [], inputs)
    )
  }
}

const main = async () => {
  const [executor, partyA, partyB] = await loadWallets()
  const [legA, legB] = await Promise.all([loadLeg('LEG_A'), loadLeg('LEG_B')])
  if (legA.admin !== legB.admin) {
    throw new Error('A CIP-112 batch settles at one registry: both legs must use instruments of the same admin')
  }
  const { admin, registryUrl } = legA

  const settlementId = `dvp2-${randomUUID().slice(0, 8)}`
  const settlement: SettlementInfo = { cid: null, executors: [executor.party], id: settlementId, meta: EMPTY_META }
  const now = Date.now()
  const deadline = new Date(now + 2 * HOUR_MS).toISOString()
  const legs: PlannedLeg[] = [
    { amount: legA.amount, instrumentId: legA.instrumentId, legId: 'leg-a', receiver: partyB, sender: partyA },
    { amount: legB.amount, instrumentId: legB.instrumentId, legId: 'leg-b', receiver: partyA, sender: partyB },
  ]

  for (const party of [partyA, partyB]) {
    console.log(`executor requests an allocation from ${party.name} (settlement ${settlementId})`)
    await submit(executor, [
      {
        CreateCommand: {
          createArguments: {
            allocations: [specFor(party, admin, legs, deadline)],
            executor: executor.party,
            meta: EMPTY_META,
            requestedAt: new Date(now).toISOString(),
            settleAt: new Date(now + HOUR_MS).toISOString(),
            settlement,
          },
          templateId: ALLOCATION_REQUEST_TEMPLATE_ID,
        },
      },
    ])
  }

  await allocate(partyA, settlementId, registryUrl)
  await allocate(partyB, settlementId, registryUrl)

  const allocations = (await readInterface<AllocationView>(executor, ALLOCATION_INTERFACE_ID)).filter(
    ({ view }) => view.settlement.id === settlementId && view.allocation.admin === admin
  )
  const settleArguments = {
    actors: [executor.party],
    allocations: allocations.map(({ contractId }) => ({
      allocationCid: contractId,
      extraTransferLegSides: [],
      nextIterationFunding: null,
    })),
    extraArgs: EMPTY_EXTRA_ARGS,
    settlement,
    transferLegs: legs.map((leg) => ({
      amount: leg.amount,
      instrumentId: leg.instrumentId,
      meta: EMPTY_META,
      receiver: accountOf(leg.receiver.party),
      sender: accountOf(leg.sender.party),
      transferLegId: leg.legId,
    })),
  }
  const factory = await registryCall<FactoryResponse>(registryUrl, '/registry/allocation/v2/settlement-factory', 'POST', {
    choiceArguments: settleArguments,
    excludeDebugFields: true,
  })
  if (!factory.factoryId) {
    throw new Error(`Registry returned no V2 settlement factory: ${factory.error ?? 'no error given'}`)
  }

  console.log(`executor settles ${legs.length} legs atomically`)
  await submit(
    executor,
    [
      exercise(
        SETTLEMENT_FACTORY_INTERFACE_ID,
        factory.factoryId,
        'SettlementFactory_SettleBatch',
        withContext(settleArguments, factory.choiceContext?.choiceContextData ?? {})
      ),
    ],
    disclose(factory.choiceContext?.disclosedContracts ?? [], allocations)
  )

  const requests = await readTemplate<{ settlement: SettlementInfo }>(executor, ALLOCATION_REQUEST_TEMPLATE_ID)
  for (const { contractId } of requests.filter(({ args }) => args.settlement.id === settlementId)) {
    console.log('executor withdraws a request left open')
    await submit(executor, [
      exercise(ALLOCATION_REQUEST_INTERFACE_ID, contractId, 'AllocationRequest_Withdraw', {
        actors: [executor.party],
        extraArgs: reasonExtraArgs('settled'),
      }),
    ])
  }

  console.log(`✅ Settlement ${settlementId} settled`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
