# Canton DvP executor (allocation requests)

Runs a two-leg Delivery-vs-Payment end to end with **three Dfns wallets**: a settlement executor and two trading parties, A and B. Party A sends `LEG_A_AMOUNT LEG_A_INSTRUMENT_ID` to party B, and party B sends `LEG_B_AMOUNT LEG_B_INSTRUMENT_ID` to party A.

The executor sends each party an allocation request, each party allocates its holdings, and the executor settles both legs in one atomic transaction. Two scripts cover the two token standards:

- `cip56.ts`: CIP-56 allocations, settled through a settlement agreement that each party approves with a standing delegation to the executor.
- `cip112.ts`: CIP-112 (allocation V2), settled with one `SettlementFactory_SettleBatch` at the registry.

All ledger reads go through the Dfns Canton Ledger API proxy (`dfns.wallets.cantonLedgerApiProxy`), and all writes through `dfns.wallets.signAndBroadcastTransaction`. You don't need your own participant URL or OAuth credentials.

## Prerequisites

- A `Service Account`: refer to the [developer guide](https://docs.dfns.co/guides/developers/service-account).
- Three activated Canton wallets on the same network. Party A holds at least `LEG_A_AMOUNT` of instrument A, and party B at least `LEG_B_AMOUNT` of instrument B.
- The token implementation packages vetted on the participants hosting the three parties:
  - for `cip56.ts`, the CIP-56 token implementation package (allocation requests) and its settlement authorization package (standing delegations, settlement proposals and agreements);
  - for `cip112.ts`, the CIP-112 token implementation package.
- For `cip112.ts`, both instruments must be issued by the same admin: a batch settles at one registry.

## Setup

Copy `.env.example` to `.env` and set the following values:

- `DFNS_API_URL` = `https://api.dfns.io`
- `DFNS_ORG_ID` = Dfns Organisation ID (see how to [find your organisation ID](https://docs.dfns.co/guides/find-organization-id))
- `DFNS_CRED_ID` = the `Signing Key Cred ID` of your service account
- `DFNS_PRIVATE_KEY` = the private key of your service account
- `DFNS_AUTH_TOKEN` = the auth token of your service account, starting with `eyJ0...`
- `EXECUTOR_WALLET_ID`, `PARTY_A_WALLET_ID`, `PARTY_B_WALLET_ID` = the three Dfns [wallet](https://docs.dfns.co/api-reference/wallets) IDs
- `LEG_A_INSTRUMENT_ID`, `LEG_A_AMOUNT`, `LEG_A_REGISTRY_URL` = what party A sends, and the token standard registry of that instrument
- `LEG_B_INSTRUMENT_ID`, `LEG_B_AMOUNT`, `LEG_B_REGISTRY_URL` = what party B sends, and the token standard registry of that instrument
- `TOKEN_IMPL_MODULE_PREFIX` = the module prefix of the token implementation templates, without the template name
- `TOKEN_IMPL_CIP56_PACKAGE`, `SETTLEMENT_AUTHORIZATION_PACKAGE`, `TOKEN_IMPL_CIP112_PACKAGE` = the package names of the token implementation, prefixed with `#`

The instrument admin of each leg is read from its registry (`/registry/metadata/v1/info`).

Then:

```shell
npm install
npm run cip56
npm run cip112
```

## What `cip56.ts` does

1. Each party grants the executor a standing delegation, unless it already has one.
2. The executor creates one allocation request per party, with that party's leg.
3. Each party reads its request, picks unlocked holdings that cover its leg, fetches the allocation factory from the registry and exercises `AllocationFactory_Allocate`.
4. The executor proposes the settlement through party A's delegation, then approves it for every party still missing, through each party's delegation. The last approval creates the settlement agreement.
5. The executor fetches the `execute-transfer` choice context of each allocation from its registry, and exercises `SettlementAgreement_Settle` on both allocations at once.
6. The executor archives the fulfilled allocation requests.

## What `cip112.ts` does

1. The executor creates one V2 allocation request per party, listing the sender and receiver sides of both legs for that party.
2. Each party allocates through the V2 allocation factory of the registry. A party funds the legs it sends, and also allocates its receiving side.
3. Once both parties have allocated, the executor fetches the V2 settlement factory from the registry and exercises `SettlementFactory_SettleBatch` on both allocations.
4. The executor withdraws the allocation requests still open.

## Output

Every ledger write prints the wallet, the Dfns transaction id and the Canton update id. A final `✅ Settlement <id> settled` marks success.

```shell
> npm run cip56

party A already delegates to the executor
party B already delegates to the executor
executor requests leg-a from party A (settlement dvp-8faeb8b7)
  executor: transaction tx-01k9s-kvlti-eut8cjr95mmqa699, update 12209ceb...
executor requests leg-b from party B (settlement dvp-8faeb8b7)
  executor: transaction tx-01k9s-kvq05-e1vaofd8goha4o93, update 1220fd97...
party A allocates 5.0000000000 DfnsToken3 to leg-a
  party A: transaction tx-01k9s-kvuea-evmqs8d9kgj8u8ok, update 1220eee5...
party B allocates 1.0000000000 DfnsToken2 to leg-b
  party B: transaction tx-01k9s-l03q7-e6iqu0chjtmctho4, update 1220b159...
executor proposes the settlement through the delegation of party A
  executor: transaction tx-01k9s-l092c-enfqfonmciksqlc0, update 1220173e...
executor approves for party B through its delegation
  executor: transaction tx-01k9s-l0e4g-erpo6l98j1bkehhi, update 122078f7...
executor settles 2 legs atomically
  executor: transaction tx-01k9s-l0kdd-e5ebf1tffau30ige, update 12209bea...
executor archives a fulfilled allocation request
  executor: transaction tx-01k9s-l0ot2-eivp41fgjemk1uuu, update 12203563...
executor archives a fulfilled allocation request
  executor: transaction tx-01k9s-l0t7l-eahbc2sgh67jf3u5, update 12201679...
✅ Settlement dvp-8faeb8b7 settled
```

```shell
> npm run cip112

executor requests an allocation from party A (settlement dvp2-b8742e41)
  executor: transaction tx-01k9s-ja6cb-es7ppopm32reaig7, update 12200bd5...
executor requests an allocation from party B (settlement dvp2-b8742e41)
  executor: transaction tx-01k9s-jadhg-e8lae696cpl7746k, update 12205845...
party A allocates 2 leg sides
  party A: transaction tx-01k9s-jahnp-et1q7as180eage1v, update 1220f4f6...
party B allocates 2 leg sides
  party B: transaction tx-01k9s-jaq8q-e8no8a4joktkmkmf, update 12203633...
executor settles 2 legs atomically
  executor: transaction tx-01k9s-javnj-efub621s5khpesi8, update 1220e70a...
executor withdraws a request left open
  executor: transaction tx-01k9s-jb5i7-ed2ohqdbqfee85eg, update 1220fe2b...
executor withdraws a request left open
  executor: transaction tx-01k9s-jbarg-efu9rkgtm5ceoofb, update 122038e4...
✅ Settlement dvp2-b8742e41 settled
```
