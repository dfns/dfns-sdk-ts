import { randomUUID } from 'crypto'

import {
  type ChoiceContext,
  disclose,
  EMPTY_META,
  env,
  type FactoryResponse,
  type Leg,
  loadLeg,
  loadWallets,
  readInterface,
  readTemplate,
  registryCall,
  requestedAt,
  submit,
  type Wallet,
  withContext,
} from './ledger'

const HOLDING_INTERFACE_ID = '#splice-api-token-holding-v1:Splice.Api.Token.HoldingV1:Holding'
const ALLOCATION_INTERFACE_ID = '#splice-api-token-allocation-v1:Splice.Api.Token.AllocationV1:Allocation'
const ALLOCATION_REQUEST_INTERFACE_ID =
  '#splice-api-token-allocation-request-v1:Splice.Api.Token.AllocationRequestV1:AllocationRequest'
const ALLOCATION_FACTORY_INTERFACE_ID =
  '#splice-api-token-allocation-instruction-v1:Splice.Api.Token.AllocationInstructionV1:AllocationFactory'

const implTemplate = (pkg: string, entity: string) => `${pkg}:${env('TOKEN_IMPL_MODULE_PREFIX')}.${entity}:${entity}`

const ALLOCATION_REQUEST_TEMPLATE_ID = implTemplate(env('TOKEN_IMPL_CIP56_PACKAGE'), 'AllocationRequestImpl_v1')
const STANDING_DELEGATION_TEMPLATE_ID = implTemplate(
  env('SETTLEMENT_AUTHORIZATION_PACKAGE'),
  'StandingDelegationImpl_v1'
)
const SETTLEMENT_PROPOSAL_TEMPLATE_ID = implTemplate(
  env('SETTLEMENT_AUTHORIZATION_PACKAGE'),
  'SettlementProposalImpl_v1'
)
const SETTLEMENT_AGREEMENT_TEMPLATE_ID = implTemplate(
  env('SETTLEMENT_AUTHORIZATION_PACKAGE'),
  'SettlementAgreementImpl_v1'
)

const HOUR_MS = 3_600_000

type InstrumentId = { admin: string; id: string }

type TransferLeg = { sender: string; receiver: string; amount: string; instrumentId: InstrumentId; meta: unknown }

type SettlementInfo = {
  executor: string
  settlementRef: { id: string; cid: string | null }
  requestedAt: string
  allocateBefore: string
  settleBefore: string
  meta: unknown
}

type AllocationRequestView = { settlement: SettlementInfo; transferLegs: Record<string, TransferLeg> }

type AllocationView = { allocation: { settlement: SettlementInfo; transferLegId: string; transferLeg: TransferLeg } }

type HoldingView = { owner: string; instrumentId: InstrumentId; amount: string; lock: { expiresAt: string | null } | null }

type Delegation = { client: string; executor: string }

type Proposal = { settlement: SettlementInfo; tradingParties: string[]; approvers: string[] }

type Agreement = { settlement: SettlementInfo; tradingParties: string[] }

const DECIMALS = 10

const toUnits = (amount: string) => {
  const [whole, fraction = ''] = amount.split('.')
  return BigInt(whole + fraction.padEnd(DECIMALS, '0').slice(0, DECIMALS))
}

const exercise = (templateId: string, contractId: string, choice: string, choiceArgument: unknown) => ({
  ExerciseCommand: { choice, choiceArgument, contractId, templateId },
})

const grantDelegation = async (client: Wallet, executor: Wallet) => {
  const delegations = await readTemplate<Delegation>(executor, STANDING_DELEGATION_TEMPLATE_ID)
  if (delegations.some(({ args }) => args.client === client.party && args.executor === executor.party)) {
    console.log(`${client.name} already delegates to the executor`)
    return
  }
  console.log(`${client.name} grants a standing delegation to the executor`)
  await submit(client, [
    {
      CreateCommand: {
        createArguments: { client: client.party, executor: executor.party, meta: EMPTY_META },
        templateId: STANDING_DELEGATION_TEMPLATE_ID,
      },
    },
  ])
}

const delegationOf = async (executor: Wallet, client: string) => {
  const delegations = await readTemplate<Delegation>(executor, STANDING_DELEGATION_TEMPLATE_ID)
  const delegation = delegations.find(({ args }) => args.client === client && args.executor === executor.party)
  if (!delegation) {
    throw new Error(`${client} has not granted a delegation to the executor`)
  }
  return delegation.contractId
}

const allocate = async (wallet: Wallet, settlementId: string, registryOf: (admin: string) => string) => {
  const requests = await readInterface<AllocationRequestView>(wallet, ALLOCATION_REQUEST_INTERFACE_ID)
  const request = requests.find(({ view }) => view.settlement.settlementRef.id === settlementId)
  if (!request) {
    throw new Error(`${wallet.name} sees no allocation request for ${settlementId}`)
  }
  const { view } = request
  for (const [legId, leg] of Object.entries(view.transferLegs).filter(([, l]) => l.sender === wallet.party)) {
    const holdings = (await readInterface<HoldingView>(wallet, HOLDING_INTERFACE_ID))
      .filter(
        ({ view: h }) =>
          h.owner === wallet.party &&
          h.instrumentId.admin === leg.instrumentId.admin &&
          h.instrumentId.id === leg.instrumentId.id &&
          (!h.lock || (!!h.lock.expiresAt && new Date(h.lock.expiresAt) <= new Date()))
      )
      .sort((a, b) => Number(toUnits(b.view.amount) - toUnits(a.view.amount)))
    const inputs = []
    let total = 0n
    for (const holding of holdings) {
      if (total >= toUnits(leg.amount)) {
        break
      }
      inputs.push(holding)
      total += toUnits(holding.view.amount)
    }
    if (total < toUnits(leg.amount)) {
      throw new Error(`${wallet.name} holds less than ${leg.amount} unlocked ${leg.instrumentId.id}`)
    }

    const choiceArguments = {
      allocation: { settlement: view.settlement, transferLeg: leg, transferLegId: legId },
      expectedAdmin: leg.instrumentId.admin,
      extraArgs: { context: { values: {} }, meta: EMPTY_META },
      inputHoldingCids: inputs.map(({ contractId }) => contractId),
      requestedAt: requestedAt(view.settlement.requestedAt),
    }
    const registry = await registryCall<FactoryResponse>(
      registryOf(leg.instrumentId.admin),
      '/registry/allocation-instruction/v1/allocation-factory',
      'POST',
      { choiceArguments, excludeDebugFields: true }
    )
    if (!registry.factoryId) {
      throw new Error(`Registry returned no allocation factory: ${registry.error ?? 'no error given'}`)
    }
    console.log(`${wallet.name} allocates ${leg.amount} ${leg.instrumentId.id} to ${legId}`)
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

const approveAll = async (executor: Wallet, parties: Wallet[], settlementId: string) => {
  for (;;) {
    const agreements = await readTemplate<Agreement>(executor, SETTLEMENT_AGREEMENT_TEMPLATE_ID)
    const agreement = agreements.find(({ args }) => args.settlement.settlementRef.id === settlementId)
    if (agreement) {
      return agreement.contractId
    }
    const proposals = await readTemplate<Proposal>(executor, SETTLEMENT_PROPOSAL_TEMPLATE_ID)
    const proposal = proposals.find(({ args }) => args.settlement.settlementRef.id === settlementId)
    const approver = parties.find(({ party }) => proposal && !proposal.args.approvers.includes(party))
    if (!proposal || !approver) {
      throw new Error(`Settlement ${settlementId} has neither an agreement nor a pending approval`)
    }
    console.log(`executor approves for ${approver.name} through its delegation`)
    await submit(executor, [
      exercise(
        STANDING_DELEGATION_TEMPLATE_ID,
        await delegationOf(executor, approver.party),
        'StandingDelegation_AcceptSettlement',
        { proposalCid: proposal.contractId }
      ),
    ])
  }
}

const main = async () => {
  const [executor, partyA, partyB] = await loadWallets()
  const legs = await Promise.all([loadLeg('LEG_A'), loadLeg('LEG_B')])
  const registryOf = (admin: string) => legs.find((leg) => leg.admin === admin)!.registryUrl

  await grantDelegation(partyA, executor)
  await grantDelegation(partyB, executor)

  const settlementId = `dvp-${randomUUID().slice(0, 8)}`
  const now = Date.now()
  const settlement: SettlementInfo = {
    allocateBefore: new Date(now + HOUR_MS).toISOString(),
    executor: executor.party,
    meta: EMPTY_META,
    requestedAt: new Date(now).toISOString(),
    settleBefore: new Date(now + 2 * HOUR_MS).toISOString(),
    settlementRef: { cid: null, id: settlementId },
  }
  const transferLeg = (sender: Wallet, receiver: Wallet, leg: Leg): TransferLeg => ({
    amount: leg.amount,
    instrumentId: { admin: leg.admin, id: leg.instrumentId },
    meta: EMPTY_META,
    receiver: receiver.party,
    sender: sender.party,
  })
  const plannedLegs = { 'leg-a': transferLeg(partyA, partyB, legs[0]), 'leg-b': transferLeg(partyB, partyA, legs[1]) }

  for (const [legId, leg] of Object.entries(plannedLegs)) {
    console.log(`executor requests ${legId} from ${[partyA, partyB].find(({ party }) => party === leg.sender)!.name} (settlement ${settlementId})`)
    await submit(executor, [
      {
        CreateCommand: {
          createArguments: {
            executor: executor.party,
            meta: EMPTY_META,
            settlement,
            transferLegs: { [legId]: leg },
          },
          templateId: ALLOCATION_REQUEST_TEMPLATE_ID,
        },
      },
    ])
  }

  await allocate(partyA, settlementId, registryOf)
  await allocate(partyB, settlementId, registryOf)

  console.log(`executor proposes the settlement through the delegation of ${partyA.name}`)
  await submit(executor, [
    exercise(
      STANDING_DELEGATION_TEMPLATE_ID,
      await delegationOf(executor, partyA.party),
      'StandingDelegation_ProposeSettlement',
      { meta: EMPTY_META, settlement, tradingParties: [partyA.party, partyB.party] }
    ),
  ])
  const agreementCid = await approveAll(executor, [partyA, partyB], settlementId)

  const allocations = (await readInterface<AllocationView>(executor, ALLOCATION_INTERFACE_ID)).filter(
    ({ view }) =>
      view.allocation.settlement.executor === executor.party &&
      view.allocation.settlement.settlementRef.id === settlementId
  )
  const settleInputs = []
  const registryContracts = []
  for (const [legId, leg] of Object.entries(plannedLegs)) {
    const allocation = allocations.find(({ view }) => view.allocation.transferLegId === legId)
    if (!allocation) {
      throw new Error(`No allocation found for ${legId}`)
    }
    const context = await registryCall<ChoiceContext>(
      registryOf(leg.instrumentId.admin),
      `/registry/allocations/v1/${encodeURIComponent(allocation.contractId)}/choice-contexts/execute-transfer`
    )
    settleInputs.push({ allocation, context: context.choiceContextData ?? {} })
    registryContracts.push(...(context.disclosedContracts ?? []))
  }

  console.log(`executor settles ${settleInputs.length} legs atomically`)
  await submit(
    executor,
    [
      exercise(SETTLEMENT_AGREEMENT_TEMPLATE_ID, agreementCid, 'SettlementAgreement_Settle', {
        allocations: settleInputs.map(({ allocation, context }) =>
          withContext({ allocationCid: allocation.contractId }, context)
        ),
        meta: EMPTY_META,
      }),
    ],
    disclose(
      registryContracts,
      settleInputs.map(({ allocation }) => allocation)
    )
  )

  const requests = await readTemplate<{ settlement: SettlementInfo }>(executor, ALLOCATION_REQUEST_TEMPLATE_ID)
  for (const { contractId } of requests.filter(({ args }) => args.settlement.settlementRef.id === settlementId)) {
    console.log('executor archives a fulfilled allocation request')
    await submit(executor, [exercise(ALLOCATION_REQUEST_TEMPLATE_ID, contractId, 'Archive', {})])
  }

  console.log(`✅ Settlement ${settlementId} settled`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
