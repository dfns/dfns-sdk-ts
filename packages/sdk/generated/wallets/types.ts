export type AbortTransactionParams = {
    /** Wallet id. */
    walletId: string;
    /** Transaction id. */
    transactionId: string;
};

export type AbortTransactionResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type AbortTransactionRequest = AbortTransactionParams

export type AbortTransferParams = {
    /** Wallet id. */
    walletId: string;
    /** Transfer id. */
    transferId: string;
};

export type AbortTransferResponse = {
    /** Transfer id. */
    id: string;
    /** The source wallet for this tranfer. */
    walletId: string;
    /** The blockchain network this transfer is on. */
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Native";
        /** The destination address. */
        to: string;
        /** The amount of native tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag (supported networks only). */
        memo?: (string | "") | undefined;
        /** The priority that determines the fees paid for the transfer. All EVM compatible networks and Bitcoin support `priority`. Not supported for other networks. It uses the [estimate fees](https://docs.dfns.co/api-reference/networks/estimate-fees) API to calculate the transfer fees. When not specified, defaults to `Standard` priority. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** Whether to create the destination account on chains that require account creation (e.g., Stellar). Only valid for chains that require the receiver account to exist before transfer. */
        createDestinationAccount?: boolean | undefined;
        /** Optional field for Canton, if true it will create a transfer offer. */
        offer?: boolean | undefined;
        /** Optional field for Canton, especially useful in the context of offers */
        expiresAt?: string | undefined;
        /** Optional Solana-only flag. When `true` the SOL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). Use this for offline-signing flows where the construct → broadcast gap may exceed 90 seconds. The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
        useDurableNonce?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Erc20";
        /** The ERC-20 contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Aip21";
        /** The asset metadata address.  */
        metadata: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Asa";
        /** The token asset id.  */
        assetId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Asset";
        /** The token asset id.  */
        assetId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cip56";
        /** The instrument admin address. */
        instrumentAdmin: string;
        /** The instrument id. */
        instrumentId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo, recorded as the transfer reason on the ledger. */
        memo?: (string | "") | undefined;
        /** If true it will create a transfer offer. */
        offer?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cis2";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The token address following (https://proposals.concordium.com/CIS/cis-2.html#token-address). */
        tokenAddress: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cis7";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The Cis7 token identifier. */
        tokenId: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Coin";
        /** The coin identifier. */
        coin: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Erc721";
        /** The ERC-721 contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Erc7984";
        /** The ERC-7984 confidential token contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Hip17";
        /** The token to transfer. */
        tokenId: string;
        serialNumber: string;
        /** The destination address. */
        to: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
        maxCustomFees?: ({
            kind: "Native";
            /** The maximum fee accepted, in tinybars. */
            amount: string;
        } | {
            kind: "Hts";
            /** The token the fee is charged in. */
            tokenId: string;
            /** The maximum fee accepted, in minimum denomination. */
            amount: string;
        })[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Hts";
        /** The token to transfer. */
        tokenId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo. */
        memo?: (string | "") | undefined;
        /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
        maxCustomFees?: ({
            kind: "Native";
            /** The maximum fee accepted, in tinybars. */
            amount: string;
        } | {
            kind: "Hts";
            /** The token the fee is charged in. */
            tokenId: string;
            /** The maximum fee accepted, in minimum denomination. */
            amount: string;
        })[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Iou";
        /** The IOU currency code. */
        currency: string;
        /** The IOU issuer address. */
        issuer: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Sep41";
        /** The asset issuer address. */
        issuer: string;
        /** The asset code. */
        assetCode: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Snip2";
        /** The SNIP-2 (ERC-20-like) contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Snip3";
        /** The SNIP-3 (ERC-721) contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Spl" | "Spl2022";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The mint account address. */
        mint: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** If `true`, pay to create the associated token account for the recipient if it doesn't exist. Defaults to `false`. */
        createDestinationAccount?: boolean | undefined;
        /** Optional. When `true` the SPL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
        useDurableNonce?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Tep74";
        /** The destination address. */
        to: string;
        /** The Jetton master contract address. */
        master: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc10";
        /** The token ID. */
        tokenId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc20";
        /** The smart contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc721";
        /** The smart contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Xls33";
        /** The XLS-33 issuance identifier. */
        issuanceId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    };
    /** Additional metadata about the transfered asset. */
    metadata: {
        asset: {
            symbol?: string | undefined;
            /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
            decimals?: number | undefined;
            /** Whether the asset is verified by DFNS as legitimate. */
            verified?: boolean | undefined;
            /** Corresponding asset price in USD at the time of transfer. */
            quotes?: {
                [x: string]: number;
            } | undefined;
        };
    };
    /** Transfer status.
    
    | Status | Definition |
    | --- | --- |
    | `Pending` | The request is pending approval due to a policy applied to the wallet. |
    | `Executing` | The request is approved and is in the process of being executed. note this status is only set for a short time between pending and broadcasted. |
    | `Broadcasted` | The transaction has been successfully written to the mempool. |
    | `Confirmed` | The transaction has been confirmed on-chain by our indexing pipeline. |
    | `Failed` | Indicates either system failure to complete the request or the transaction failed on chain. |
    | `Rejected` | The request has been rejected by a policy approval action. | */
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transfer. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    /** The blockchain transaction hash for this transfer. */
    txHash?: string | undefined;
    /** The fee paid for this transfer in minimum denomination. */
    fee?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transfer (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was confirmed on chain. */
    dateConfirmed?: string | undefined;
    /** The id of the approval request if this transfer triggered a policy. */
    approvalId?: string | undefined;
    /** The external id provided at transfer creation time. */
    externalId?: string | undefined;
    /** The fee sponsor id used to pay for the transfer fees. */
    feeSponsorId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transfer. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type AbortTransferRequest = AbortTransferParams

export type AcceptOfferParams = {
    /** Wallet id. */
    walletId: string;
    /** Offer id. */
    offerId: string;
};

export type AcceptOfferResponse = {
    /** Offer id. */
    id: string;
    /** Organization id. */
    orgId: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    kind: "Native" | "Aip21" | "Asa" | "Coin" | "Cip56" | "Erc20" | "Erc721" | "Erc7984" | "Asset" | "Hip17" | "Hts" | "Sep41" | "Spl" | "Spl2022" | "Snip2" | "Snip3" | "Tep74" | "Trc10" | "Trc20" | "Trc721" | "Cis7" | "Cis2" | "Iou" | "Xls33";
    metadata: {
        asset: {
            symbol?: string | undefined;
            /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
            decimals?: number | undefined;
            /** Whether the asset is verified by DFNS as legitimate. */
            verified?: boolean | undefined;
            /** Corresponding asset price in USD at the time of transfer. */
            quotes?: {
                [x: string]: number;
            } | undefined;
        };
    };
    txHash: string;
    status: "Pending" | "Accepted" | "Rejected" | "Withdrawn" | "Expired";
    from: string;
    to: string;
    value: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was created. */
    timestamp: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer expires. */
    expiresAt?: string | undefined;
    memo?: string | undefined;
    /** Transaction id. */
    settlementTransactionId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was settled. */
    dateSettled?: string | undefined;
};

export type AcceptOfferRequest = AcceptOfferParams

export type ActivateWalletBody = {} | {
    /** Expiry timestamp of the Credential Deployment */
    expiry: number;
    /** Unsigned Credential Deployment to sign */
    unsignedCdiStr: string;
} | {
    /** Id of the validator on which the wallet is created for Canton networks */
    validatorId: string;
    /** Party hint used as the prefix of the Canton party id (`partyHint::fingerprint`). If omitted, an 8 character hint is derived from the wallet public key. */
    partyHint?: string | undefined;
};

export type ActivateWalletParams = {
    /** Wallet id. */
    walletId: string;
};

export type ActivateWalletResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type ActivateWalletRequest = ActivateWalletParams & { body: ActivateWalletBody }

export type BatchGetWalletAssetsBody = {
    /** The wallets to read, up to 1,000, returned in this order across pages. Without walletIds, the call reads every active wallet of your organization, oldest first, page by page. */
    walletIds?: string[] | undefined;
    /** Which assets each wallet returns: 'verified', the default, returns the native asset and the verified tokens with a nonzero balance; 'native' returns the native asset only; 'all' returns the native asset and every token with a nonzero balance, verified or not. Cannot be combined with tokens. */
    assets?: ("native" | "verified" | "all") | undefined;
    /** Returns only these tokens, up to 100, verified or not, zero balances included. A token the wallet never held is absent. With walletIds, the number of walletIds times the number of tokens is at most 25,000, such as 1,000 wallets and 25 tokens, or 250 wallets and 100 tokens; without, each page holds as many wallets as keep that product within 25,000. Write each tid as Dfns returns it: a Solana mint of the Token-2022 program is spl2022:<mint>, the kind Get Wallet Assets returns as Spl2022. Cannot be combined with assets. */
    tokens?: {
        network: string;
        /** Canonical token identifier including its kind prefix, e.g. erc20:<contract>, spl:<mint>, hts:<token-id>, or native:eth. */
        tid: string;
    }[] | undefined;
    /** Adds totals: the assets of the page summed per network and token. */
    includeTotals?: boolean | undefined;
    /** The nextPageToken of the previous page. Send it with the rest of the request unchanged to get the next wallets. */
    paginationToken?: string | undefined;
};

export type BatchGetWalletAssetsResponse = {
    /** One item per wallet found on this page, in the order of walletIds, or oldest wallet first without it. Match items by walletId: ids not found are left out. */
    items: {
        walletId: string;
        /** Network of the wallet. */
        network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
        assets: (({
            kind: "Native";
        } | {
            kind: "Aip21";
            metadata: string;
        } | {
            kind: "Asa";
            assetId: string;
        } | {
            kind: "Cis2";
            tokenAddress: string;
        } | {
            kind: "Erc20" | "Snip2" | "Trc20";
            contract: string;
        } | {
            kind: "Erc7984";
            contract: string;
        } | {
            kind: "Hts";
            tokenId: string;
        } | {
            kind: "Iou";
            currency: string;
            issuer: string;
        } | {
            kind: "Cip56";
            instrumentId: string;
            instrumentAdmin: string;
        } | {
            kind: "Coin" | "LockedCoin";
            coin: string;
        } | {
            kind: "Xls33";
            issuanceId: string;
        } | {
            kind: "Asset";
            assetId: string;
        } | {
            kind: "Cis7";
            tokenId: string;
        } | {
            kind: "Sep41";
            issuer: string;
            assetCode: string;
        } | {
            kind: "Trc10";
            tokenId: string;
        } | {
            kind: "Spl" | "Spl2022";
            mint: string;
        } | {
            kind: "Tep74";
            master: string;
        }) & {
            /** Ticker symbol of the asset, such as ETH or USDC, when it has one. */
            symbol?: string | undefined;
            /** Number of decimals of the asset: balance divided by 10^decimals is the amount in whole units. */
            decimals: number;
            /** Whether the token is verified, by DFNS or by your organization. Unverified tokens can be spam. See [Token verification](https://docs.dfns.co/guides/verify-tokens). */
            verified?: boolean | undefined;
            /** Balance in the asset's smallest unit, as a string. */
            balance: string;
            /** Canonical token identifier including its kind prefix, such as erc20:<contract>. */
            tid: string;
            /** Block of the last change Dfns recorded to this balance, not of the last time Dfns checked it. */
            blockNumber: number;
        })[];
    }[];
    /** Present when includeTotals is set: one entry per network and token, over the assets of this page. An asset whose balance is not a whole number of base units, such as a confidential token, is left out. */
    totals?: (({
        kind: "Native";
    } | {
        kind: "Aip21";
        metadata: string;
    } | {
        kind: "Asa";
        assetId: string;
    } | {
        kind: "Cis2";
        tokenAddress: string;
    } | {
        kind: "Erc20" | "Snip2" | "Trc20";
        contract: string;
    } | {
        kind: "Erc7984";
        contract: string;
    } | {
        kind: "Hts";
        tokenId: string;
    } | {
        kind: "Iou";
        currency: string;
        issuer: string;
    } | {
        kind: "Cip56";
        instrumentId: string;
        instrumentAdmin: string;
    } | {
        kind: "Coin" | "LockedCoin";
        coin: string;
    } | {
        kind: "Xls33";
        issuanceId: string;
    } | {
        kind: "Asset";
        assetId: string;
    } | {
        kind: "Cis7";
        tokenId: string;
    } | {
        kind: "Sep41";
        issuer: string;
        assetCode: string;
    } | {
        kind: "Trc10";
        tokenId: string;
    } | {
        kind: "Spl" | "Spl2022";
        mint: string;
    } | {
        kind: "Tep74";
        master: string;
    }) & {
        /** Ticker symbol of the asset, such as ETH or USDC, when it has one. */
        symbol?: string | undefined;
        /** Number of decimals of the asset: balance divided by 10^decimals is the amount in whole units. */
        decimals: number;
        /** Whether the token is verified, by DFNS or by your organization. Unverified tokens can be spam. See [Token verification](https://docs.dfns.co/guides/verify-tokens). */
        verified?: boolean | undefined;
        /** Sum of the returned balances of this token, in the asset's smallest unit. */
        balance: string;
        /** Network of the token. */
        network: string;
        /** Canonical token identifier including its kind prefix, such as erc20:<contract>. */
        tid: string;
    })[] | undefined;
    /** Present when more wallets remain. Send it as paginationToken, with the rest of the request unchanged, to get them. */
    nextPageToken?: string | undefined;
};

export type BatchGetWalletAssetsRequest = { body: BatchGetWalletAssetsBody }

export type BulkCreateWalletsBody = {
    /** Networks the wallets will be created on, all sharing an address format (e.g. EVM networks). Each address in the batch gets one wallet per network. */
    networks: ("Adi" | "ArbitrumOne" | "Arc" | "Areum" | "AvalancheC" | "Base" | "Bob" | "Bsc" | "Berachain" | "Besu" | "Besu2" | "Besu3" | "Besu4" | "Besu5" | "Besu6" | "Celo" | "Codex" | "Ethereum" | "EthereumClassic" | "FantomOpera" | "FlareC" | "FlowEvm" | "HyperEvm" | "Ink" | "Monad" | "Optimism" | "Plasma" | "Plume" | "Polygon" | "Race" | "Rayls" | "Robinhood" | "SeiPacific1" | "Sonic" | "Tempo" | "Tsc" | "Xdc" | "XLayer" | "EthereumSepolia" | "EthereumHolesky" | "EthereumHoodi" | "BscTestnet" | "BaseSepolia" | "ArbitrumSepolia" | "OptimismSepolia" | "Tron" | "TronNile" | "Solana" | "SolanaDevnet" | "Bitcoin")[];
    /** Number of addresses to create in the batch (1 to 1000000), each with one wallet per network. */
    count: number;
    /** Required name prefix shared by every wallet in the batch; wallet at index N is named `${name}${N}`. */
    name: string;
    /** List of tags applied to every wallet in the batch. If specified, requires the `Wallets:Tags:Add` permission. */
    tags?: string[] | undefined;
    /** Key store to mint the batch master key in. Defaults to your organization primary store. */
    keystoreId?: string | undefined;
};

export type BulkCreateWalletsResponse = {
    /** ID of the bulk wallet creation job. */
    id: string;
    /** Bulk wallet creation job status. */
    status: "Pending" | "InProgress" | "Completed" | "PartiallyCompleted" | "Failed";
};

export type BulkCreateWalletsRequest = { body: BulkCreateWalletsBody }

export type CancelTransactionParams = {
    /** Wallet id. */
    walletId: string;
    /** Transaction id. */
    transactionId: string;
};

export type CancelTransactionResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type CancelTransactionRequest = CancelTransactionParams

export type CancelTransferParams = {
    /** Wallet id. */
    walletId: string;
    /** Transfer id. */
    transferId: string;
};

export type CancelTransferResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type CancelTransferRequest = CancelTransferParams

export type CantonLedgerApiProxyBody = {
    /** The HTTP method used against the Canton Ledger API. */
    requestMethod: "GET" | "POST";
    /** The Canton Ledger API resource path, beginning with `/v2/` (e.g. `/v2/state/active-contracts`). */
    resource: string;
    /** Optional JSON body, forwarded verbatim for POST resources. Must be omitted for GET resources. */
    body?: unknown | undefined;
};

export type CantonLedgerApiProxyParams = {
    /** Wallet id. */
    walletId: string;
};

export type CantonLedgerApiProxyResponse = unknown;

export type CantonLedgerApiProxyRequest = CantonLedgerApiProxyParams & { body: CantonLedgerApiProxyBody }

export type CreateWalletBody = {
    /** Network used for the wallet. */
    network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
    /** Wallet nickname. */
    name?: string | undefined;
    /** Options for the wallet's underlying key */
    signingKey?: {
        /** Use this parameter to create a wallet from an existing key. This enables one key to be used across multiple networks and have the same address if networks share the same address format, ex. `Ethereum` and `Polygon`. If specified, requires the `Keys:Reuse` permission. If the key is delegated to an end user, then the new wallet will be automatically delegated to the same end user. */
        id?: string | undefined;
        /** Use this to specify the new key scheme for networks that support multiple key formats. ex. use `Schnorr` to create a `Bitcoin Taproot` wallet. */
        scheme?: ("DH" | "ECDSA" | "EdDSA" | "Schnorr") | undefined;
        /** Use this to specify the new key curve for networks that support multiple key formats. */
        curve?: ("ed25519" | "secp256k1" | "stark") | undefined;
        /** Use this to specify the key store the key material is saved to. */
        storeId?: string | undefined;
        /** Use this for hierarchical deterministic key derivation. */
        deriveFrom?: {
            /** The master key to derive from. */
            keyId: string;
            /** Use this to specify the derivation path of the signing key, e.g. `m/44'/60'/0'/0/0`. Hardened levels are written with `'` (not `h`). At most 15 levels. One will be auto generated if left blank. */
            path?: string | undefined;
        } | undefined;
    } | undefined;
    /** ID of the end user to delegate this wallet to. The wallet will only be usable by the end user. More info [here](https://docs.dfns.co/advanced/delegated-wallets). */
    delegateTo?: string | undefined;
    /** Specify if you want to create the wallet from a service account and later [delegate it](/api-reference/keys/delegate-key) to an end user. */
    delayDelegation?: boolean | undefined;
    /** User-defined value that can be used to correlate the entity with an external system */
    externalId?: string | undefined;
    /** List of tags to be created for this wallet. If specified, requires the `Wallets:Tags:Add` permission, like the [Tag Wallet](https://docs.dfns.co/api-reference/wallets/tag-wallet) endpoint. */
    tags?: string[] | undefined;
};

export type CreateWalletResponse = {
    /** ID of the wallet. */
    id: string;
    /** Network this wallet is bound to. */
    network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
    /** Wallet address on its corresponding network. */
    address?: string | undefined;
    /** Details about the key underlying the wallet. */
    signingKey: {
        /** Key id. */
        id: string;
        /** The cryptographic scheme for the key. */
        scheme: "DH" | "ECDSA" | "EdDSA" | "Schnorr";
        /** The elliptic curve for the key. */
        curve: "ed25519" | "secp256k1" | "stark";
        /** Hex-encoded value of the public key. */
        publicKey: string;
        /** The end user ID the key (and wallet) is delegated to. */
        delegatedTo?: string | undefined;
        /** ID of the key store the signing key lives in (see [List Key Stores](https://docs.dfns.co/api-reference/key-stores/list-key-stores)). Use it to tell wallets apart by custody setup, for instance to scope a policy to one store with the `keyStoreId` policy filter. */
        storeId?: string | undefined;
    };
    /** Wallet status. */
    status: "Active" | "Inactive" | "Archived";
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was deleted. */
    dateDeleted?: string | undefined;
    /** Wallet nickname. */
    name?: string | undefined;
    /** Whether the wallet is owned by an end user (non-custodial), or by your organization (custodial). */
    custodial: boolean;
    /** User-defined value that can be used to correlate the entity with an external system. */
    externalId?: string | undefined;
    /** List of tags. */
    tags: string[];
    /** @deprecated use `networkInfo.validatorId` instead. */
    validatorId?: string | undefined;
    /** Additional chain-dependent information about the wallet. Only returned by Get Wallet. */
    networkInfo?: {
        /** Confirmed Solana durable-nonce accounts owned by this wallet. */
        nonceAccounts?: string[] | undefined;
        /** Id of the validator on which the wallet is created for Canton networks. */
        validatorId?: string | undefined;
    } | undefined;
    /** The vault controlling this wallet, absent for ordinary wallets. A vault wallet is read-only, its funds move through the vault endpoints, and it carries its vault name and tags as its own. */
    vaultId?: string | undefined;
};

export type CreateWalletRequest = { body: CreateWalletBody }

export type DelegateWalletBody = {
    userId: string;
};

export type DelegateWalletParams = {
    walletId: string;
};

export type DelegateWalletResponse = {
    walletId: string;
    status: "Delegated";
};

export type DelegateWalletRequest = DelegateWalletParams & { body: DelegateWalletBody }

export type ExportWalletBody = {
    /** The public encryption key the signers should encrypt their key shares to. */
    encryptionKey: string;
    /** The protocol/curve combinations the client is able to reconstruct the key from. */
    supportedSchemes: {
        /** An MPC protocol the client supports. */
        protocol: ("CGGMP24" | "FROST" | "FROST_BITCOIN" | "GLOW20_DH" | "KU23") | "CGGMP21";
        /** An elliptic curve the client supports. */
        curve: "ed25519" | "secp256k1" | "stark";
    }[];
};

export type ExportWalletParams = {
    walletId: string;
};

export type ExportWalletResponse = {
    /** Hex-encoded public key of the exported key. */
    publicKey: string;
    /** The MPC protocol the key shares are for. */
    protocol: ("CGGMP24" | "FROST" | "FROST_BITCOIN" | "GLOW20_DH" | "KU23") | "CGGMP21";
    /** The elliptic curve of the exported key. */
    curve: "ed25519" | "secp256k1" | "stark";
    /** The TSS threshold of the wallet private signing key shares */
    minSigners: number;
    /** Keyshares of the exported wallet. They are encrypted with the provided encryption key. The exported private key is re-constructed from these keyshares. */
    encryptedKeyShares: {
        /** Base64-encoded ID of the signer exported the encrypted keyshare */
        signerId: string;
        /** Base64-encoded keyshare */
        encryptedKeyShare: string;
    }[];
};

export type ExportWalletRequest = ExportWalletParams & { body: ExportWalletBody }

export type GenerateSignatureBody = {
    kind: "Hash";
    /** 32-byte hash in hex encoded format. */
    hash: string;
    /** Required when signing with a Schnorr key. Specify the merkle root for tweaking the signing key, or the empty string "" to tweak with the default merkle root. */
    taprootMerkleRoot?: string | undefined;
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Message";
    /** An arbitrary hex encoded message. */
    message: string;
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Transaction";
    /** The unsigned hex-encoded transaction or JSON object for compatible networks */
    transaction: string | {};
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Eip191";
    /** Hex-encoded message. */
    message: string;
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Eip712";
    /** Type definitions. */
    types: {
        [x: string]: {
            name: string;
            type: string;
        }[];
    };
    /** Domain separator. */
    domain: {
        /** Name of the signing domain. */
        name?: string | undefined;
        /** Current major version of the signing domain. */
        version?: string | undefined;
        /** Chain ID. */
        chainId?: (number | string) | undefined;
        /** The address of the contract that will verify the signature. */
        verifyingContract?: string | undefined;
        /** 32-byte value as a last-resort domain separator. */
        salt?: string | undefined;
    };
    /** Structured message to sign. */
    message: {
        [x: string]: unknown;
    };
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Eip7702";
    /** The address of the contract the signer's EOA will be delegated to. */
    address: string;
    /** The current nonce of the signer EOA. */
    nonce: number;
    /** Chain ID. */
    chainId: number;
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Snip12";
    /** The primary type of the message. */
    primaryType: string;
    /** Type definitions. */
    types: {
        [x: string]: {
            name: string;
            type: string;
        }[];
    };
    /** Domain separator. */
    domain: {
        /** Name of the signing domain. */
        name?: string | undefined;
        /** Current major version of the signing domain. */
        version?: string | undefined;
        /** Chain ID. */
        chainId?: (number | string) | undefined;
        /** Revision of the domain. */
        revision?: (number | string) | undefined;
    };
    /** Structured message to sign. */
    message: {
        [x: string]: unknown;
    };
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Psbt";
    /** The hex encoded PSBT. */
    psbt: string;
    /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
    sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Bip322";
    /** The generic message hex encoded. */
    message: string;
    /** Defaults to Simple if not present. The formatted signature is returned in the `signedData` field in the response. */
    format?: ("Simple" | "Full") | undefined;
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "SignDocDirect";
    /** The hex encoded `SignDoc` Protobuf. */
    signDoc: string;
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "SignerPayload";
    /** The unsigned Signer Payload formatted as JSON, or as a serialized hex-encoded buffer.
    
    Please refer to the original Polkadot definition for more details: [SignerPayloadJson](https://github.com/polkadot-js/api/blob/v16.2.2/packages/types/src/types/extrinsic.ts#L32). Note that additional fields will be rejected.
    
    | Field                | Description                                                                              | Type - Optional      |
    | -------------------- | ---------------------------------------------------------------------------------------- | -------------------- |
    | `address`            | ss58-encoded address of the sending account.                                             | String               |
    | `blockHash`          | The hash of the checkpoint block, hex encoded.                                           | String               |
    | `blockNumber`        | The checkpoint block number, hex encoded.                                                | String               |
    | `era`                | The number of blocks after the checkpoint for which a transaction is valid, hex encoded. | String               |
    | `genesisHash`        | The genesis hash of the chain, hex encoded.                                              | String               |
    | `metadataHash`       | The metadataHash for the CheckMetadataHash SignedExtension, hex encoded.                 | String *(optional)*  |
    | `mode`               | flag indicating whether to verify the metadata hash or not.                              | Integer *(optional)* |
    | `method`             | The encoded method with arguments, hex encoded.                                          | String               |
    | `nonce`              | The nonce for the transaction, hex encoded.                                              | String               |
    | `tip`                | The tip to increase transaction priority, hex encoded.                                   | String               |
    | `version`            | The version of the extrinsic.                                                            | Integer              |
    | `specVersion`        | The current spec version for the runtime, hex encoded.                                   | String               |
    | `transactionVersion` | The current transaction version for the runtime, hex encoded.                            | String               |
    | `signedExtensions`   | The applicable signed extensions for this runtime.                                       | Array<String>       |
    
    ```json
    {
      "network": "Polymesh",
      "kind": "SignerPayload",
      "payload": {
        "address": "5H5tTnmLUqRgvTZvTwCdBKYjKLBm2gkp7u38Q9UUdJa8m6rX",
        "blockHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
        "blockNumber": "0x00000000",
        "era": "0x00",
        "genesisHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
        "method": "0x07141f3da32e72ac6eb6cb40d9e757594363a617b2c3964a2b6ec6895c6648f48d500000",
        "nonce": "0x00000000",
        "tip": "0x00000000000000000000000000000000",
        "version": 4,
        "specVersion": "0x006adb7a",
        "transactionVersion": "0x00000007",
        "signedExtensions": []
      }
    }
    ```
     */
    payload: string | {};
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Cip8";
    /** The generic message hex encoded. */
    payload?: string | undefined;
    /** Allows an application to ask the user to sign some extra data but NOT put it inside the COSE structure (only as part of the data to sign). */
    externalAad?: string | undefined;
    context: "Signature1";
    /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
    network?: string | undefined;
    /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
};

export type GenerateSignatureParams = {
    /** The wallet to sign with. */
    walletId: string;
};

export type GenerateSignatureResponse = {
    /** Signature id. */
    id: string;
    /** Key id. */
    keyId: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Hash";
        /** 32-byte hash in hex encoded format. */
        hash: string;
        /** Required when signing with a Schnorr key. Specify the merkle root for tweaking the signing key, or the empty string "" to tweak with the default merkle root. */
        taprootMerkleRoot?: string | undefined;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Message";
        /** An arbitrary hex encoded message. */
        message: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Transaction";
        /** The unsigned hex-encoded transaction or JSON object for compatible networks */
        transaction: string | {};
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip191";
        /** Hex-encoded message. */
        message: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip712";
        /** Type definitions. */
        types: {
            [x: string]: {
                name: string;
                type: string;
            }[];
        };
        /** Domain separator. */
        domain: {
            /** Name of the signing domain. */
            name?: string | undefined;
            /** Current major version of the signing domain. */
            version?: string | undefined;
            /** Chain ID. */
            chainId?: (number | string) | undefined;
            /** The address of the contract that will verify the signature. */
            verifyingContract?: string | undefined;
            /** 32-byte value as a last-resort domain separator. */
            salt?: string | undefined;
        };
        /** Structured message to sign. */
        message: {
            [x: string]: unknown;
        };
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip7702";
        /** The address of the contract the signer's EOA will be delegated to. */
        address: string;
        /** The current nonce of the signer EOA. */
        nonce: number;
        /** Chain ID. */
        chainId: number;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Snip12";
        /** The primary type of the message. */
        primaryType: string;
        /** Type definitions. */
        types: {
            [x: string]: {
                name: string;
                type: string;
            }[];
        };
        /** Domain separator. */
        domain: {
            /** Name of the signing domain. */
            name?: string | undefined;
            /** Current major version of the signing domain. */
            version?: string | undefined;
            /** Chain ID. */
            chainId?: (number | string) | undefined;
            /** Revision of the domain. */
            revision?: (number | string) | undefined;
        };
        /** Structured message to sign. */
        message: {
            [x: string]: unknown;
        };
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Bip322";
        /** The generic message hex encoded. */
        message: string;
        /** Defaults to Simple if not present. The formatted signature is returned in the `signedData` field in the response. */
        format?: ("Simple" | "Full") | undefined;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        /** The hex encoded `SignDoc` Protobuf. */
        signDoc: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignerPayload";
        /** The unsigned Signer Payload formatted as JSON, or as a serialized hex-encoded buffer.
        
        Please refer to the original Polkadot definition for more details: [SignerPayloadJson](https://github.com/polkadot-js/api/blob/v16.2.2/packages/types/src/types/extrinsic.ts#L32). Note that additional fields will be rejected.
        
        | Field                | Description                                                                              | Type - Optional      |
        | -------------------- | ---------------------------------------------------------------------------------------- | -------------------- |
        | `address`            | ss58-encoded address of the sending account.                                             | String               |
        | `blockHash`          | The hash of the checkpoint block, hex encoded.                                           | String               |
        | `blockNumber`        | The checkpoint block number, hex encoded.                                                | String               |
        | `era`                | The number of blocks after the checkpoint for which a transaction is valid, hex encoded. | String               |
        | `genesisHash`        | The genesis hash of the chain, hex encoded.                                              | String               |
        | `metadataHash`       | The metadataHash for the CheckMetadataHash SignedExtension, hex encoded.                 | String *(optional)*  |
        | `mode`               | flag indicating whether to verify the metadata hash or not.                              | Integer *(optional)* |
        | `method`             | The encoded method with arguments, hex encoded.                                          | String               |
        | `nonce`              | The nonce for the transaction, hex encoded.                                              | String               |
        | `tip`                | The tip to increase transaction priority, hex encoded.                                   | String               |
        | `version`            | The version of the extrinsic.                                                            | Integer              |
        | `specVersion`        | The current spec version for the runtime, hex encoded.                                   | String               |
        | `transactionVersion` | The current transaction version for the runtime, hex encoded.                            | String               |
        | `signedExtensions`   | The applicable signed extensions for this runtime.                                       | Array<String>       |
        
        ```json
        {
          "network": "Polymesh",
          "kind": "SignerPayload",
          "payload": {
            "address": "5H5tTnmLUqRgvTZvTwCdBKYjKLBm2gkp7u38Q9UUdJa8m6rX",
            "blockHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
            "blockNumber": "0x00000000",
            "era": "0x00",
            "genesisHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
            "method": "0x07141f3da32e72ac6eb6cb40d9e757594363a617b2c3964a2b6ec6895c6648f48d500000",
            "nonce": "0x00000000",
            "tip": "0x00000000000000000000000000000000",
            "version": 4,
            "specVersion": "0x006adb7a",
            "transactionVersion": "0x00000007",
            "signedExtensions": []
          }
        }
        ```
         */
        payload: string | {};
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Cip8";
        /** The generic message hex encoded. */
        payload?: string | undefined;
        /** Allows an application to ask the user to sign some extra data but NOT put it inside the COSE structure (only as part of the data to sign). */
        externalAad?: string | undefined;
        context: "Signature1";
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "DfnsSmartAccountTransaction";
        structured: {
            address: string;
            userOperations: {
                to: string;
                value?: string | undefined;
                data?: string | undefined;
            }[];
            message: {
                kind: "Eip712";
                domain: {
                    name?: string | undefined;
                    version?: string | undefined;
                    chainId?: (number | string) | undefined;
                    verifyingContract?: string | undefined;
                    salt?: string | undefined;
                };
                types: {
                    [x: string]: {
                        name: string;
                        type: string;
                    }[];
                };
                message: {
                    [x: string]: any;
                };
            };
            authorization?: {
                kind: "Eip7702";
                address: string;
                nonce: number;
                chainId: number;
            } | undefined;
        };
        signatures: {
            [x: string]: {
                /** The `r` component of the signature, hex encoded. */
                r: string;
                /** The `s` component of the signature, hex encoded. */
                s: string;
                /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
                recid?: number | undefined;
                /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
                encoded?: string | undefined;
            };
        };
        transactionReference: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarFeeBumpTransaction";
        innerTransaction: string;
        transactionReference: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Signed" | "Confirmed" | "Failed" | "Rejected";
    reason?: string | undefined;
    signature?: {
        /** The `r` component of the signature, hex encoded. */
        r: string;
        /** The `s` component of the signature, hex encoded. */
        s: string;
        /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
        recid?: number | undefined;
        /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
        encoded?: string | undefined;
    } | undefined;
    signatures?: {
        /** The `r` component of the signature, hex encoded. */
        r: string;
        /** The `s` component of the signature, hex encoded. */
        s: string;
        /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
        recid?: number | undefined;
        /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
        encoded?: string | undefined;
    }[] | undefined;
    signedData?: string | undefined;
    /** The network of the wallet. */
    network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this signature request (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was signed. */
    dateSigned?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
    /** The wallet that was used for signing. */
    walletId: string;
};

export type GenerateSignatureRequest = GenerateSignatureParams & { body: GenerateSignatureBody }

export type GetBulkWalletJobParams = {
    /** The bulk wallet creation job to retrieve. */
    jobId: string;
};

export type GetBulkWalletJobResponse = {
    /** ID of the bulk wallet creation job. */
    id: string;
    /** ID of the org that owns the job. */
    orgId: string;
    /** Bulk wallet creation job status. */
    status: "Pending" | "InProgress" | "Completed" | "PartiallyCompleted" | "Failed";
    /** Networks the wallets are created on, one wallet per address each. */
    networks: string[];
    /** Name prefix shared by every wallet in the batch; wallet at index N is named `${namePrefix}${N}`. */
    namePrefix: string;
    /** List of tags. */
    tags: string[];
    /** Total number of wallets requested in the batch. */
    totalCount: number;
    /** Number of wallets created so far. */
    completedCount: number;
    /** Key store the batch keys are minted in. */
    keystoreId: string;
    /** Master key the batch wallets are derived from. */
    masterKeyId?: string | undefined;
    /** Failure reason, set when the job did not complete fully. */
    reason?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job is next retried. */
    nextRetryDate?: string | undefined;
    /** Number of retry attempts made so far. */
    nextRetryAttempt?: number | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job was last updated. */
    dateUpdated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job finished. */
    dateCompleted?: string | undefined;
};

export type GetBulkWalletJobRequest = GetBulkWalletJobParams

export type GetOfferParams = {
    /** Wallet id. */
    walletId: string;
    /** Offer id. */
    offerId: string;
};

export type GetOfferResponse = {
    /** Offer id. */
    id: string;
    /** Organization id. */
    orgId: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    kind: "Native" | "Aip21" | "Asa" | "Coin" | "Cip56" | "Erc20" | "Erc721" | "Erc7984" | "Asset" | "Hip17" | "Hts" | "Sep41" | "Spl" | "Spl2022" | "Snip2" | "Snip3" | "Tep74" | "Trc10" | "Trc20" | "Trc721" | "Cis7" | "Cis2" | "Iou" | "Xls33";
    metadata: {
        asset: {
            symbol?: string | undefined;
            /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
            decimals?: number | undefined;
            /** Whether the asset is verified by DFNS as legitimate. */
            verified?: boolean | undefined;
            /** Corresponding asset price in USD at the time of transfer. */
            quotes?: {
                [x: string]: number;
            } | undefined;
        };
    };
    txHash: string;
    status: "Pending" | "Accepted" | "Rejected" | "Withdrawn" | "Expired";
    from: string;
    to: string;
    value: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was created. */
    timestamp: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer expires. */
    expiresAt?: string | undefined;
    memo?: string | undefined;
    /** Transaction id. */
    settlementTransactionId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was settled. */
    dateSettled?: string | undefined;
};

export type GetOfferRequest = GetOfferParams

export type GetSignatureParams = {
    /** The wallet that was used for signing. */
    walletId: string;
    /** The signature request to retrieve. */
    signatureId: string;
};

export type GetSignatureResponse = {
    /** Signature id. */
    id: string;
    /** Key id. */
    keyId: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Hash";
        /** 32-byte hash in hex encoded format. */
        hash: string;
        /** Required when signing with a Schnorr key. Specify the merkle root for tweaking the signing key, or the empty string "" to tweak with the default merkle root. */
        taprootMerkleRoot?: string | undefined;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Message";
        /** An arbitrary hex encoded message. */
        message: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Transaction";
        /** The unsigned hex-encoded transaction or JSON object for compatible networks */
        transaction: string | {};
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip191";
        /** Hex-encoded message. */
        message: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip712";
        /** Type definitions. */
        types: {
            [x: string]: {
                name: string;
                type: string;
            }[];
        };
        /** Domain separator. */
        domain: {
            /** Name of the signing domain. */
            name?: string | undefined;
            /** Current major version of the signing domain. */
            version?: string | undefined;
            /** Chain ID. */
            chainId?: (number | string) | undefined;
            /** The address of the contract that will verify the signature. */
            verifyingContract?: string | undefined;
            /** 32-byte value as a last-resort domain separator. */
            salt?: string | undefined;
        };
        /** Structured message to sign. */
        message: {
            [x: string]: unknown;
        };
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip7702";
        /** The address of the contract the signer's EOA will be delegated to. */
        address: string;
        /** The current nonce of the signer EOA. */
        nonce: number;
        /** Chain ID. */
        chainId: number;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Snip12";
        /** The primary type of the message. */
        primaryType: string;
        /** Type definitions. */
        types: {
            [x: string]: {
                name: string;
                type: string;
            }[];
        };
        /** Domain separator. */
        domain: {
            /** Name of the signing domain. */
            name?: string | undefined;
            /** Current major version of the signing domain. */
            version?: string | undefined;
            /** Chain ID. */
            chainId?: (number | string) | undefined;
            /** Revision of the domain. */
            revision?: (number | string) | undefined;
        };
        /** Structured message to sign. */
        message: {
            [x: string]: unknown;
        };
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Bip322";
        /** The generic message hex encoded. */
        message: string;
        /** Defaults to Simple if not present. The formatted signature is returned in the `signedData` field in the response. */
        format?: ("Simple" | "Full") | undefined;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        /** The hex encoded `SignDoc` Protobuf. */
        signDoc: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignerPayload";
        /** The unsigned Signer Payload formatted as JSON, or as a serialized hex-encoded buffer.
        
        Please refer to the original Polkadot definition for more details: [SignerPayloadJson](https://github.com/polkadot-js/api/blob/v16.2.2/packages/types/src/types/extrinsic.ts#L32). Note that additional fields will be rejected.
        
        | Field                | Description                                                                              | Type - Optional      |
        | -------------------- | ---------------------------------------------------------------------------------------- | -------------------- |
        | `address`            | ss58-encoded address of the sending account.                                             | String               |
        | `blockHash`          | The hash of the checkpoint block, hex encoded.                                           | String               |
        | `blockNumber`        | The checkpoint block number, hex encoded.                                                | String               |
        | `era`                | The number of blocks after the checkpoint for which a transaction is valid, hex encoded. | String               |
        | `genesisHash`        | The genesis hash of the chain, hex encoded.                                              | String               |
        | `metadataHash`       | The metadataHash for the CheckMetadataHash SignedExtension, hex encoded.                 | String *(optional)*  |
        | `mode`               | flag indicating whether to verify the metadata hash or not.                              | Integer *(optional)* |
        | `method`             | The encoded method with arguments, hex encoded.                                          | String               |
        | `nonce`              | The nonce for the transaction, hex encoded.                                              | String               |
        | `tip`                | The tip to increase transaction priority, hex encoded.                                   | String               |
        | `version`            | The version of the extrinsic.                                                            | Integer              |
        | `specVersion`        | The current spec version for the runtime, hex encoded.                                   | String               |
        | `transactionVersion` | The current transaction version for the runtime, hex encoded.                            | String               |
        | `signedExtensions`   | The applicable signed extensions for this runtime.                                       | Array<String>       |
        
        ```json
        {
          "network": "Polymesh",
          "kind": "SignerPayload",
          "payload": {
            "address": "5H5tTnmLUqRgvTZvTwCdBKYjKLBm2gkp7u38Q9UUdJa8m6rX",
            "blockHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
            "blockNumber": "0x00000000",
            "era": "0x00",
            "genesisHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
            "method": "0x07141f3da32e72ac6eb6cb40d9e757594363a617b2c3964a2b6ec6895c6648f48d500000",
            "nonce": "0x00000000",
            "tip": "0x00000000000000000000000000000000",
            "version": 4,
            "specVersion": "0x006adb7a",
            "transactionVersion": "0x00000007",
            "signedExtensions": []
          }
        }
        ```
         */
        payload: string | {};
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Cip8";
        /** The generic message hex encoded. */
        payload?: string | undefined;
        /** Allows an application to ask the user to sign some extra data but NOT put it inside the COSE structure (only as part of the data to sign). */
        externalAad?: string | undefined;
        context: "Signature1";
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "DfnsSmartAccountTransaction";
        structured: {
            address: string;
            userOperations: {
                to: string;
                value?: string | undefined;
                data?: string | undefined;
            }[];
            message: {
                kind: "Eip712";
                domain: {
                    name?: string | undefined;
                    version?: string | undefined;
                    chainId?: (number | string) | undefined;
                    verifyingContract?: string | undefined;
                    salt?: string | undefined;
                };
                types: {
                    [x: string]: {
                        name: string;
                        type: string;
                    }[];
                };
                message: {
                    [x: string]: any;
                };
            };
            authorization?: {
                kind: "Eip7702";
                address: string;
                nonce: number;
                chainId: number;
            } | undefined;
        };
        signatures: {
            [x: string]: {
                /** The `r` component of the signature, hex encoded. */
                r: string;
                /** The `s` component of the signature, hex encoded. */
                s: string;
                /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
                recid?: number | undefined;
                /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
                encoded?: string | undefined;
            };
        };
        transactionReference: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarFeeBumpTransaction";
        innerTransaction: string;
        transactionReference: string;
        /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
        network?: string | undefined;
        /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
        blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Signed" | "Confirmed" | "Failed" | "Rejected";
    reason?: string | undefined;
    signature?: {
        /** The `r` component of the signature, hex encoded. */
        r: string;
        /** The `s` component of the signature, hex encoded. */
        s: string;
        /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
        recid?: number | undefined;
        /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
        encoded?: string | undefined;
    } | undefined;
    signatures?: {
        /** The `r` component of the signature, hex encoded. */
        r: string;
        /** The `s` component of the signature, hex encoded. */
        s: string;
        /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
        recid?: number | undefined;
        /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
        encoded?: string | undefined;
    }[] | undefined;
    signedData?: string | undefined;
    network?: string | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this signature request (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was signed. */
    dateSigned?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type GetSignatureRequest = GetSignatureParams

export type GetTransactionParams = {
    /** Wallet id. */
    walletId: string;
    /** Transaction id. */
    transactionId: string;
};

export type GetTransactionResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type GetTransactionRequest = GetTransactionParams

export type GetTransferParams = {
    /** Wallet id. */
    walletId: string;
    /** Transfer id. */
    transferId: string;
};

export type GetTransferResponse = {
    /** Transfer id. */
    id: string;
    /** The source wallet for this tranfer. */
    walletId: string;
    /** The blockchain network this transfer is on. */
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Native";
        /** The destination address. */
        to: string;
        /** The amount of native tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag (supported networks only). */
        memo?: (string | "") | undefined;
        /** The priority that determines the fees paid for the transfer. All EVM compatible networks and Bitcoin support `priority`. Not supported for other networks. It uses the [estimate fees](https://docs.dfns.co/api-reference/networks/estimate-fees) API to calculate the transfer fees. When not specified, defaults to `Standard` priority. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** Whether to create the destination account on chains that require account creation (e.g., Stellar). Only valid for chains that require the receiver account to exist before transfer. */
        createDestinationAccount?: boolean | undefined;
        /** Optional field for Canton, if true it will create a transfer offer. */
        offer?: boolean | undefined;
        /** Optional field for Canton, especially useful in the context of offers */
        expiresAt?: string | undefined;
        /** Optional Solana-only flag. When `true` the SOL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). Use this for offline-signing flows where the construct → broadcast gap may exceed 90 seconds. The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
        useDurableNonce?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Erc20";
        /** The ERC-20 contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Aip21";
        /** The asset metadata address.  */
        metadata: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Asa";
        /** The token asset id.  */
        assetId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Asset";
        /** The token asset id.  */
        assetId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cip56";
        /** The instrument admin address. */
        instrumentAdmin: string;
        /** The instrument id. */
        instrumentId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo, recorded as the transfer reason on the ledger. */
        memo?: (string | "") | undefined;
        /** If true it will create a transfer offer. */
        offer?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cis2";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The token address following (https://proposals.concordium.com/CIS/cis-2.html#token-address). */
        tokenAddress: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cis7";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The Cis7 token identifier. */
        tokenId: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Coin";
        /** The coin identifier. */
        coin: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Erc721";
        /** The ERC-721 contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Erc7984";
        /** The ERC-7984 confidential token contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Hip17";
        /** The token to transfer. */
        tokenId: string;
        serialNumber: string;
        /** The destination address. */
        to: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
        maxCustomFees?: ({
            kind: "Native";
            /** The maximum fee accepted, in tinybars. */
            amount: string;
        } | {
            kind: "Hts";
            /** The token the fee is charged in. */
            tokenId: string;
            /** The maximum fee accepted, in minimum denomination. */
            amount: string;
        })[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Hts";
        /** The token to transfer. */
        tokenId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo. */
        memo?: (string | "") | undefined;
        /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
        maxCustomFees?: ({
            kind: "Native";
            /** The maximum fee accepted, in tinybars. */
            amount: string;
        } | {
            kind: "Hts";
            /** The token the fee is charged in. */
            tokenId: string;
            /** The maximum fee accepted, in minimum denomination. */
            amount: string;
        })[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Iou";
        /** The IOU currency code. */
        currency: string;
        /** The IOU issuer address. */
        issuer: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Sep41";
        /** The asset issuer address. */
        issuer: string;
        /** The asset code. */
        assetCode: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Snip2";
        /** The SNIP-2 (ERC-20-like) contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Snip3";
        /** The SNIP-3 (ERC-721) contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Spl" | "Spl2022";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The mint account address. */
        mint: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** If `true`, pay to create the associated token account for the recipient if it doesn't exist. Defaults to `false`. */
        createDestinationAccount?: boolean | undefined;
        /** Optional. When `true` the SPL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
        useDurableNonce?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Tep74";
        /** The destination address. */
        to: string;
        /** The Jetton master contract address. */
        master: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc10";
        /** The token ID. */
        tokenId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc20";
        /** The smart contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc721";
        /** The smart contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Xls33";
        /** The XLS-33 issuance identifier. */
        issuanceId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    };
    /** Additional metadata about the transfered asset. */
    metadata: {
        asset: {
            symbol?: string | undefined;
            /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
            decimals?: number | undefined;
            /** Whether the asset is verified by DFNS as legitimate. */
            verified?: boolean | undefined;
            /** Corresponding asset price in USD at the time of transfer. */
            quotes?: {
                [x: string]: number;
            } | undefined;
        };
    };
    /** Transfer status.
    
    | Status | Definition |
    | --- | --- |
    | `Pending` | The request is pending approval due to a policy applied to the wallet. |
    | `Executing` | The request is approved and is in the process of being executed. note this status is only set for a short time between pending and broadcasted. |
    | `Broadcasted` | The transaction has been successfully written to the mempool. |
    | `Confirmed` | The transaction has been confirmed on-chain by our indexing pipeline. |
    | `Failed` | Indicates either system failure to complete the request or the transaction failed on chain. |
    | `Rejected` | The request has been rejected by a policy approval action. | */
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transfer. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    /** The blockchain transaction hash for this transfer. */
    txHash?: string | undefined;
    /** The fee paid for this transfer in minimum denomination. */
    fee?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transfer (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was confirmed on chain. */
    dateConfirmed?: string | undefined;
    /** The id of the approval request if this transfer triggered a policy. */
    approvalId?: string | undefined;
    /** The external id provided at transfer creation time. */
    externalId?: string | undefined;
    /** The fee sponsor id used to pay for the transfer fees. */
    feeSponsorId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transfer. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type GetTransferRequest = GetTransferParams

export type GetWalletParams = {
    /** The wallet to retrieve. */
    walletId: string;
};

export type GetWalletResponse = {
    /** ID of the wallet. */
    id: string;
    /** Network this wallet is bound to. */
    network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
    /** Wallet address on its corresponding network. */
    address?: string | undefined;
    /** Details about the key underlying the wallet. */
    signingKey: {
        /** Key id. */
        id: string;
        /** The cryptographic scheme for the key. */
        scheme: "DH" | "ECDSA" | "EdDSA" | "Schnorr";
        /** The elliptic curve for the key. */
        curve: "ed25519" | "secp256k1" | "stark";
        /** Hex-encoded value of the public key. */
        publicKey: string;
        /** The end user ID the key (and wallet) is delegated to. */
        delegatedTo?: string | undefined;
        /** ID of the key store the signing key lives in (see [List Key Stores](https://docs.dfns.co/api-reference/key-stores/list-key-stores)). Use it to tell wallets apart by custody setup, for instance to scope a policy to one store with the `keyStoreId` policy filter. */
        storeId?: string | undefined;
    };
    /** Wallet status. */
    status: "Active" | "Inactive" | "Archived";
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was deleted. */
    dateDeleted?: string | undefined;
    /** Wallet nickname. */
    name?: string | undefined;
    /** Whether the wallet is owned by an end user (non-custodial), or by your organization (custodial). */
    custodial: boolean;
    /** User-defined value that can be used to correlate the entity with an external system. */
    externalId?: string | undefined;
    /** List of tags. */
    tags: string[];
    /** @deprecated use `networkInfo.validatorId` instead. */
    validatorId?: string | undefined;
    /** Additional chain-dependent information about the wallet. Only returned by Get Wallet. */
    networkInfo?: {
        /** Confirmed Solana durable-nonce accounts owned by this wallet. */
        nonceAccounts?: string[] | undefined;
        /** Id of the validator on which the wallet is created for Canton networks. */
        validatorId?: string | undefined;
    } | undefined;
    /** The vault controlling this wallet, absent for ordinary wallets. A vault wallet is read-only, its funds move through the vault endpoints, and it carries its vault name and tags as its own. */
    vaultId?: string | undefined;
};

export type GetWalletRequest = GetWalletParams

export type GetWalletAssetsParams = {
    walletId: string;
};

export type GetWalletAssetsQuery = {
    /** Set to `true` to include the total fiat value (net worth) of all assets held in the wallet. */
    netWorth?: "true" | undefined;
};

export type GetWalletAssetsResponse = {
    walletId: string;
    network: string;
    assets: (({
        kind: "Native";
    } | {
        kind: "Aip21";
        metadata: string;
    } | {
        kind: "Asa";
        assetId: string;
    } | {
        kind: "Cis2";
        tokenAddress: string;
    } | {
        kind: "Erc20" | "Snip2" | "Trc20";
        contract: string;
    } | {
        kind: "Erc7984";
        contract: string;
    } | {
        kind: "Hts";
        tokenId: string;
    } | {
        kind: "Iou";
        currency: string;
        issuer: string;
    } | {
        kind: "Cip56";
        instrumentId: string;
        instrumentAdmin: string;
    } | {
        kind: "Coin" | "LockedCoin";
        coin: string;
    } | {
        kind: "Xls33";
        issuanceId: string;
    } | {
        kind: "Asset";
        assetId: string;
    } | {
        kind: "Cis7";
        tokenId: string;
    } | {
        kind: "Sep41";
        issuer: string;
        assetCode: string;
    } | {
        kind: "Trc10";
        tokenId: string;
    } | {
        kind: "Spl" | "Spl2022";
        mint: string;
    } | {
        kind: "Tep74";
        master: string;
    }) & {
        /** Ticker symbol of the asset, such as ETH or USDC, when it has one. */
        symbol?: string | undefined;
        /** Number of decimals of the asset: balance divided by 10^decimals is the amount in whole units. */
        decimals: number;
        /** Whether the token is verified, by DFNS or by your organization. Unverified tokens can be spam. See [Token verification](https://docs.dfns.co/guides/verify-tokens). */
        verified?: boolean | undefined;
        /** Balance in the asset's smallest unit, as a string. */
        balance: string;
        /** Current market price of the asset, keyed by fiat currency (e.g. USD). Sourced from DFNS market data. */
        quotes?: {
            [x: string]: number;
        } | undefined;
    })[];
    /** Total fiat value (net worth) of all assets held in the wallet, keyed by currency (e.g. USD). Returned only when the request includes `netWorth=true`. */
    netWorth?: {
        [x: string]: number;
    } | undefined;
};

export type GetWalletAssetsRequest = GetWalletAssetsParams & { query?: GetWalletAssetsQuery }

export type GetWalletHistoryParams = {
    /** Wallet you want to get the history from. */
    walletId: string;
};

export type GetWalletHistoryQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    /** Transfer direction. */
    direction?: ("In" | "Out") | undefined;
    /** Blockchain event kind. */
    kind?: ("NativeTransfer" | "Aip21Transfer" | "AsaTransfer" | "AssetTransfer" | "Cip56Transfer" | "Cis2Transfer" | "Cis7Transfer" | "CoinTransfer" | "Erc20Transfer" | "Erc721Transfer" | "Erc7984Transfer" | "HederaErc20Transfer" | "HederaErc721Transfer" | "Hip17Transfer" | "HtsTransfer" | "IouTransfer" | "LockedCoinTransfer" | "Sep41Transfer" | "Snip2Transfer" | "Snip3Transfer" | "SplTransfer" | "Spl2022Transfer" | "Tep74Transfer" | "Trc10Transfer" | "Trc20Transfer" | "Trc721Transfer" | "UtxoTransfer" | "Xls33Transfer") | undefined;
    contract?: string | undefined;
};

export type GetWalletHistoryResponse = {
    /** Current page items. */
    items: ({
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "NativeTransfer";
        from?: string | undefined;
        to?: string | undefined;
        value: string;
        fee?: string | undefined;
        memo?: string | undefined;
        liquidityPool?: string | undefined;
        balanceId?: string | undefined;
        /** @deprecated use metadata.asset.symbol instead */
        symbol: string;
        /** @deprecated use metadata.asset.decimals instead */
        decimals: number;
        /** @deprecated use metadata.asset.verified instead */
        verified?: boolean | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Aip21Transfer";
        metadataAddress: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "AsaTransfer";
        assetId: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
        optIn?: boolean | undefined;
        optOut?: boolean | undefined;
        clawback?: boolean | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "AssetTransfer";
        assetId: string;
        from?: string | undefined;
        to?: string | undefined;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Cip56Transfer";
        instrumentId: string;
        instrumentAdmin: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
        memo?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "CoinTransfer";
        coin: string;
        from: string;
        tos?: string[] | undefined;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Cis2Transfer";
        from?: string | undefined;
        to?: string | undefined;
        value: string;
        tokenAddress: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Cis7Transfer";
        from?: string | undefined;
        to?: string | undefined;
        value: string;
        fee?: string | undefined;
        tokenId: string;
        memo?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Erc20Transfer";
        contract: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
        /** @deprecated use metadata.asset.symbol instead */
        symbol?: string | undefined;
        /** @deprecated use metadata.asset.decimals instead */
        decimals: number;
        /** @deprecated use metadata.asset.verified instead */
        verified?: boolean | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Erc721Transfer";
        contract: string;
        from: string;
        to: string;
        tokenId: string;
        fee?: string | undefined;
        /** @deprecated use metadata.asset.symbol instead */
        symbol?: string | undefined;
        /** @deprecated use metadata.asset.verified instead */
        verified?: boolean | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Erc7984Transfer";
        contract: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
        /** @deprecated use metadata.asset.symbol instead */
        symbol?: string | undefined;
        /** @deprecated use metadata.asset.decimals instead */
        decimals: number;
        /** @deprecated use metadata.asset.verified instead */
        verified?: boolean | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "HederaErc20Transfer";
        contract: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
        transactionId?: string | undefined;
        /** EVM keccak256 hash of the HIP-410 inner tx. Absent on legacy-migrated rows. */
        evmTxHash?: string | undefined;
        /** @deprecated use metadata.asset.symbol instead */
        symbol?: string | undefined;
        /** @deprecated use metadata.asset.decimals instead */
        decimals: number;
        /** @deprecated use metadata.asset.verified instead */
        verified?: boolean | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "HederaErc721Transfer";
        contract: string;
        from: string;
        to: string;
        tokenId: string;
        fee?: string | undefined;
        transactionId?: string | undefined;
        /** EVM keccak256 hash of the HIP-410 inner tx. Absent on legacy-migrated rows. */
        evmTxHash?: string | undefined;
        /** @deprecated use metadata.asset.symbol instead */
        symbol?: string | undefined;
        /** @deprecated use metadata.asset.verified instead */
        verified?: boolean | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Hip17Transfer";
        tokenId: string;
        serialNumber: string;
        from?: string | undefined;
        to?: string | undefined;
        fee?: string | undefined;
        transactionId?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "HtsTransfer";
        tokenId?: string | undefined;
        froms: string[];
        tos: string[];
        value: string;
        fee?: string | undefined;
        transactionId?: string | undefined;
        evmTxHash?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "IouTransfer";
        currency: string;
        issuer: string;
        from?: string | undefined;
        to?: string | undefined;
        value: string;
        fee?: string | undefined;
        memo?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "LockedCoinTransfer";
        coin: string;
        from: string;
        tos?: string[] | undefined;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Xls33Transfer";
        issuanceId: string;
        from?: string | undefined;
        to?: string | undefined;
        value: string;
        fee?: string | undefined;
        memo?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Sep41Transfer";
        issuer: string;
        assetCode: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
        memo?: string | undefined;
        liquidityPool?: string | undefined;
        balanceId?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Snip2Transfer";
        contract: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Snip3Transfer";
        contract: string;
        from: string;
        to: string;
        tokenId: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "SplTransfer" | "Spl2022Transfer";
        from?: string | undefined;
        to?: string | undefined;
        mint: string;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Tep74Transfer";
        master: string;
        from: string;
        to?: string | undefined;
        value: string;
        fee?: string | undefined;
        memo?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Trc10Transfer";
        tokenId: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Trc20Transfer";
        contract: string;
        from: string;
        to: string;
        value: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "Trc721Transfer";
        contract: string;
        from: string;
        to: string;
        tokenId: string;
        fee?: string | undefined;
    } | {
        walletId: string;
        direction: "In" | "Out";
        network: string;
        blockNumber: number;
        txHash: string;
        /** Position of the event within the transaction. An opaque string whose format depends on the network; not set when the event has no position of its own. On EVM networks: the block scoped log index of the Transfer log as a decimal string for ERC-20, ERC-721 and ERC-7984 transfers (always set), not set for a native transfer carried by the transaction's own value, and `internal:` followed by the call tree position (for example `internal:1.2`) for native value moved by an internal call. Use `txHash`, `index` and `direction` together to identify an event, and do not parse `index` as a number. */
        index?: string | undefined;
        timestamp: string;
        status: "Included" | "Confirmed";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
            fee?: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            } | undefined;
        };
        kind: "UtxoTransfer";
        /** Only set for Cardano asset transfers. */
        assetId?: string | undefined;
        froms: string[];
        tos: string[];
        value: string;
        fee?: string | undefined;
        /** Outbound transfers only: per-recipient outputs of the transaction, change excluded. */
        outputs?: {
            index: number;
            address: string;
            value: string;
        }[] | undefined;
    })[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
    /** Wallet id. */
    walletId: string;
    network: string;
};

export type GetWalletHistoryRequest = GetWalletHistoryParams & { query?: GetWalletHistoryQuery }

export type GetWalletNftsParams = {
    walletId: string;
};

export type GetWalletNftsResponse = {
    walletId: string;
    network: string;
    nfts: ({
        kind: "Asa";
        /** The NFT id. */
        assetId: string;
        /** The NFT symbol. */
        symbol?: string | undefined;
        /** The NFT metadata URI. */
        tokenUri?: string | undefined;
    } | {
        kind: "Erc721" | "Snip3" | "Trc721";
        /** contract address. */
        contract: string;
        /** The NFT id. */
        tokenId: string;
        /** The NFT symbol. */
        symbol?: string | undefined;
        /** The NFT metadata URI. */
        tokenUri?: string | undefined;
    } | {
        kind: "Hip17";
        /** The NFT id. */
        tokenId: string;
        /** The NFT serial number. */
        serialNumber: string;
        /** The NFT symbol. */
        symbol?: string | undefined;
        /** The NFT metadata URI. */
        tokenUri?: string | undefined;
    })[];
};

export type GetWalletNftsRequest = GetWalletNftsParams

export type ImportWalletBody = {
    /** Nickname for the imported key. */
    name?: string | undefined;
    /** The elliptic curve of the private key being imported. */
    curve: "ed25519" | "secp256k1" | "stark";
    /** The MPC protocol the key shares are formatted for. */
    protocol: ("CGGMP24" | "FROST" | "FROST_BITCOIN" | "GLOW20_DH" | "KU23") | "CGGMP21";
    /** The TSS threshold: the minimum number of key shares required to sign. */
    minSigners: number;
    /** One key share per signer, each encrypted to that signer. */
    encryptedKeyShares: {
        /** ID of the signer this key share is for. */
        signerId: string;
        /** The key share encrypted to the target signer. */
        encryptedKeyShare: string;
    }[];
    network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
    externalId?: string | undefined;
};

export type ImportWalletResponse = {
    /** ID of the wallet. */
    id: string;
    /** Network this wallet is bound to. */
    network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
    /** Wallet address on its corresponding network. */
    address?: string | undefined;
    /** Details about the key underlying the wallet. */
    signingKey: {
        /** Key id. */
        id: string;
        /** The cryptographic scheme for the key. */
        scheme: "DH" | "ECDSA" | "EdDSA" | "Schnorr";
        /** The elliptic curve for the key. */
        curve: "ed25519" | "secp256k1" | "stark";
        /** Hex-encoded value of the public key. */
        publicKey: string;
        /** The end user ID the key (and wallet) is delegated to. */
        delegatedTo?: string | undefined;
        /** ID of the key store the signing key lives in (see [List Key Stores](https://docs.dfns.co/api-reference/key-stores/list-key-stores)). Use it to tell wallets apart by custody setup, for instance to scope a policy to one store with the `keyStoreId` policy filter. */
        storeId?: string | undefined;
    };
    /** Wallet status. */
    status: "Active" | "Inactive" | "Archived";
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was deleted. */
    dateDeleted?: string | undefined;
    /** Wallet nickname. */
    name?: string | undefined;
    /** Whether the wallet is owned by an end user (non-custodial), or by your organization (custodial). */
    custodial: boolean;
    /** User-defined value that can be used to correlate the entity with an external system. */
    externalId?: string | undefined;
    /** List of tags. */
    tags: string[];
    /** @deprecated use `networkInfo.validatorId` instead. */
    validatorId?: string | undefined;
    /** Additional chain-dependent information about the wallet. Only returned by Get Wallet. */
    networkInfo?: {
        /** Confirmed Solana durable-nonce accounts owned by this wallet. */
        nonceAccounts?: string[] | undefined;
        /** Id of the validator on which the wallet is created for Canton networks. */
        validatorId?: string | undefined;
    } | undefined;
    /** The vault controlling this wallet, absent for ordinary wallets. A vault wallet is read-only, its funds move through the vault endpoints, and it carries its vault name and tags as its own. */
    vaultId?: string | undefined;
};

export type ImportWalletRequest = { body: ImportWalletBody }

export type ListBulkWalletJobsQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    /** Filter jobs by status. */
    status?: ("Pending" | "InProgress" | "Completed" | "PartiallyCompleted" | "Failed") | undefined;
};

export type ListBulkWalletJobsResponse = {
    /** Current page items. */
    items: {
        /** ID of the bulk wallet creation job. */
        id: string;
        /** ID of the org that owns the job. */
        orgId: string;
        /** Bulk wallet creation job status. */
        status: "Pending" | "InProgress" | "Completed" | "PartiallyCompleted" | "Failed";
        /** Networks the wallets are created on, one wallet per address each. */
        networks: string[];
        /** Name prefix shared by every wallet in the batch; wallet at index N is named `${namePrefix}${N}`. */
        namePrefix: string;
        /** List of tags. */
        tags: string[];
        /** Total number of wallets requested in the batch. */
        totalCount: number;
        /** Number of wallets created so far. */
        completedCount: number;
        /** Key store the batch keys are minted in. */
        keystoreId: string;
        /** Master key the batch wallets are derived from. */
        masterKeyId?: string | undefined;
        /** Failure reason, set when the job did not complete fully. */
        reason?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job is next retried. */
        nextRetryDate?: string | undefined;
        /** Number of retry attempts made so far. */
        nextRetryAttempt?: number | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job was created. */
        dateCreated: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job was last updated. */
        dateUpdated: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when the job finished. */
        dateCompleted?: string | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListBulkWalletJobsRequest = { query?: ListBulkWalletJobsQuery }

export type ListBulkWalletJobWalletsParams = {
    /** The bulk wallet creation job whose wallets to list. */
    jobId: string;
};

export type ListBulkWalletJobWalletsQuery = {
    /** Maximum number of items to return. */
    limit?: number;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListBulkWalletJobWalletsResponse = {
    /** Current page items. */
    items: {
        /** ID of the wallet. */
        id: string;
        /** Network this wallet is bound to. */
        network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
        /** Wallet address on its corresponding network. */
        address?: string | undefined;
        /** Details about the key underlying the wallet. */
        signingKey: {
            /** Key id. */
            id: string;
            /** The cryptographic scheme for the key. */
            scheme: "DH" | "ECDSA" | "EdDSA" | "Schnorr";
            /** The elliptic curve for the key. */
            curve: "ed25519" | "secp256k1" | "stark";
            /** Hex-encoded value of the public key. */
            publicKey: string;
            /** The end user ID the key (and wallet) is delegated to. */
            delegatedTo?: string | undefined;
            /** ID of the key store the signing key lives in (see [List Key Stores](https://docs.dfns.co/api-reference/key-stores/list-key-stores)). Use it to tell wallets apart by custody setup, for instance to scope a policy to one store with the `keyStoreId` policy filter. */
            storeId?: string | undefined;
        };
        /** Wallet status. */
        status: "Active" | "Inactive" | "Archived";
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was created. */
        dateCreated: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was deleted. */
        dateDeleted?: string | undefined;
        /** Wallet nickname. */
        name?: string | undefined;
        /** Whether the wallet is owned by an end user (non-custodial), or by your organization (custodial). */
        custodial: boolean;
        /** User-defined value that can be used to correlate the entity with an external system. */
        externalId?: string | undefined;
        /** List of tags. */
        tags: string[];
        /** @deprecated use `networkInfo.validatorId` instead. */
        validatorId?: string | undefined;
        /** Additional chain-dependent information about the wallet. Only returned by Get Wallet. */
        networkInfo?: {
            /** Confirmed Solana durable-nonce accounts owned by this wallet. */
            nonceAccounts?: string[] | undefined;
            /** Id of the validator on which the wallet is created for Canton networks. */
            validatorId?: string | undefined;
        } | undefined;
        /** The vault controlling this wallet, absent for ordinary wallets. A vault wallet is read-only, its funds move through the vault endpoints, and it carries its vault name and tags as its own. */
        vaultId?: string | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListBulkWalletJobWalletsRequest = ListBulkWalletJobWalletsParams & { query?: ListBulkWalletJobWalletsQuery }

export type ListOffersParams = {
    /** Wallet id. */
    walletId: string;
};

export type ListOffersQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListOffersResponse = {
    /** Current page items. */
    items: {
        /** Offer id. */
        id: string;
        /** Organization id. */
        orgId: string;
        /** Wallet id. */
        walletId: string;
        network: string;
        kind: "Native" | "Aip21" | "Asa" | "Coin" | "Cip56" | "Erc20" | "Erc721" | "Erc7984" | "Asset" | "Hip17" | "Hts" | "Sep41" | "Spl" | "Spl2022" | "Snip2" | "Snip3" | "Tep74" | "Trc10" | "Trc20" | "Trc721" | "Cis7" | "Cis2" | "Iou" | "Xls33";
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
        };
        txHash: string;
        status: "Pending" | "Accepted" | "Rejected" | "Withdrawn" | "Expired";
        from: string;
        to: string;
        value: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was created. */
        timestamp: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer expires. */
        expiresAt?: string | undefined;
        memo?: string | undefined;
        /** Transaction id. */
        settlementTransactionId?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was settled. */
        dateSettled?: string | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListOffersRequest = ListOffersParams & { query?: ListOffersQuery }

export type ListOrgWalletHistoryQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Start of the time range to query. */
    startTime: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). End of the time range to query. */
    endTime: string;
};

export type ListOrgWalletHistoryResponse = {
    orgId: string;
    items: {
        timestamp: string;
        walletId: string;
        network: string;
        direction: string;
        from?: string | undefined;
        to?: string | undefined;
        amount?: string | undefined;
        tokenId?: string | undefined;
        asset?: string | undefined;
        symbol?: string | undefined;
        decimals?: string | undefined;
        fee?: string | undefined;
        feeSymbol?: string | undefined;
        feeDecimals?: string | undefined;
        txHash: string;
        verified?: boolean | undefined;
        usdAmount?: string | undefined;
    }[];
    nextPageToken?: string | undefined;
} | string;

export type ListOrgWalletHistoryRequest = { query?: ListOrgWalletHistoryQuery }

export type ListSignaturesParams = {
    /** The wallet to list signatures for. */
    walletId: string;
};

export type ListSignaturesQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListSignaturesResponse = {
    /** Current page items. */
    items: {
        /** Signature id. */
        id: string;
        /** Key id. */
        keyId: string;
        /** The user who initiated the request. */
        requester: {
            /** User id. */
            userId: string;
            /** Token id. */
            tokenId?: string | undefined;
        };
        requestBody: {
            kind: "Hash";
            /** 32-byte hash in hex encoded format. */
            hash: string;
            /** Required when signing with a Schnorr key. Specify the merkle root for tweaking the signing key, or the empty string "" to tweak with the default merkle root. */
            taprootMerkleRoot?: string | undefined;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Message";
            /** An arbitrary hex encoded message. */
            message: string;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Transaction";
            /** The unsigned hex-encoded transaction or JSON object for compatible networks */
            transaction: string | {};
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Eip191";
            /** Hex-encoded message. */
            message: string;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Eip712";
            /** Type definitions. */
            types: {
                [x: string]: {
                    name: string;
                    type: string;
                }[];
            };
            /** Domain separator. */
            domain: {
                /** Name of the signing domain. */
                name?: string | undefined;
                /** Current major version of the signing domain. */
                version?: string | undefined;
                /** Chain ID. */
                chainId?: (number | string) | undefined;
                /** The address of the contract that will verify the signature. */
                verifyingContract?: string | undefined;
                /** 32-byte value as a last-resort domain separator. */
                salt?: string | undefined;
            };
            /** Structured message to sign. */
            message: {
                [x: string]: unknown;
            };
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Eip7702";
            /** The address of the contract the signer's EOA will be delegated to. */
            address: string;
            /** The current nonce of the signer EOA. */
            nonce: number;
            /** Chain ID. */
            chainId: number;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Snip12";
            /** The primary type of the message. */
            primaryType: string;
            /** Type definitions. */
            types: {
                [x: string]: {
                    name: string;
                    type: string;
                }[];
            };
            /** Domain separator. */
            domain: {
                /** Name of the signing domain. */
                name?: string | undefined;
                /** Current major version of the signing domain. */
                version?: string | undefined;
                /** Chain ID. */
                chainId?: (number | string) | undefined;
                /** Revision of the domain. */
                revision?: (number | string) | undefined;
            };
            /** Structured message to sign. */
            message: {
                [x: string]: unknown;
            };
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Psbt";
            /** The hex encoded PSBT. */
            psbt: string;
            /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
            sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Bip322";
            /** The generic message hex encoded. */
            message: string;
            /** Defaults to Simple if not present. The formatted signature is returned in the `signedData` field in the response. */
            format?: ("Simple" | "Full") | undefined;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "SignDocDirect";
            /** The hex encoded `SignDoc` Protobuf. */
            signDoc: string;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "SignerPayload";
            /** The unsigned Signer Payload formatted as JSON, or as a serialized hex-encoded buffer.
            
            Please refer to the original Polkadot definition for more details: [SignerPayloadJson](https://github.com/polkadot-js/api/blob/v16.2.2/packages/types/src/types/extrinsic.ts#L32). Note that additional fields will be rejected.
            
            | Field                | Description                                                                              | Type - Optional      |
            | -------------------- | ---------------------------------------------------------------------------------------- | -------------------- |
            | `address`            | ss58-encoded address of the sending account.                                             | String               |
            | `blockHash`          | The hash of the checkpoint block, hex encoded.                                           | String               |
            | `blockNumber`        | The checkpoint block number, hex encoded.                                                | String               |
            | `era`                | The number of blocks after the checkpoint for which a transaction is valid, hex encoded. | String               |
            | `genesisHash`        | The genesis hash of the chain, hex encoded.                                              | String               |
            | `metadataHash`       | The metadataHash for the CheckMetadataHash SignedExtension, hex encoded.                 | String *(optional)*  |
            | `mode`               | flag indicating whether to verify the metadata hash or not.                              | Integer *(optional)* |
            | `method`             | The encoded method with arguments, hex encoded.                                          | String               |
            | `nonce`              | The nonce for the transaction, hex encoded.                                              | String               |
            | `tip`                | The tip to increase transaction priority, hex encoded.                                   | String               |
            | `version`            | The version of the extrinsic.                                                            | Integer              |
            | `specVersion`        | The current spec version for the runtime, hex encoded.                                   | String               |
            | `transactionVersion` | The current transaction version for the runtime, hex encoded.                            | String               |
            | `signedExtensions`   | The applicable signed extensions for this runtime.                                       | Array<String>       |
            
            ```json
            {
              "network": "Polymesh",
              "kind": "SignerPayload",
              "payload": {
                "address": "5H5tTnmLUqRgvTZvTwCdBKYjKLBm2gkp7u38Q9UUdJa8m6rX",
                "blockHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
                "blockNumber": "0x00000000",
                "era": "0x00",
                "genesisHash": "0x2ace05e703aa50b48c0ccccfc8b424f7aab9a1e2c424ed12e45d20b1e8ffd0d6",
                "method": "0x07141f3da32e72ac6eb6cb40d9e757594363a617b2c3964a2b6ec6895c6648f48d500000",
                "nonce": "0x00000000",
                "tip": "0x00000000000000000000000000000000",
                "version": 4,
                "specVersion": "0x006adb7a",
                "transactionVersion": "0x00000007",
                "signedExtensions": []
              }
            }
            ```
             */
            payload: string | {};
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Cip8";
            /** The generic message hex encoded. */
            payload?: string | undefined;
            /** Allows an application to ask the user to sign some extra data but NOT put it inside the COSE structure (only as part of the data to sign). */
            externalAad?: string | undefined;
            context: "Signature1";
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "DfnsSmartAccountTransaction";
            structured: {
                address: string;
                userOperations: {
                    to: string;
                    value?: string | undefined;
                    data?: string | undefined;
                }[];
                message: {
                    kind: "Eip712";
                    domain: {
                        name?: string | undefined;
                        version?: string | undefined;
                        chainId?: (number | string) | undefined;
                        verifyingContract?: string | undefined;
                        salt?: string | undefined;
                    };
                    types: {
                        [x: string]: {
                            name: string;
                            type: string;
                        }[];
                    };
                    message: {
                        [x: string]: any;
                    };
                };
                authorization?: {
                    kind: "Eip7702";
                    address: string;
                    nonce: number;
                    chainId: number;
                } | undefined;
            };
            signatures: {
                [x: string]: {
                    /** The `r` component of the signature, hex encoded. */
                    r: string;
                    /** The `s` component of the signature, hex encoded. */
                    s: string;
                    /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
                    recid?: number | undefined;
                    /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
                    encoded?: string | undefined;
                };
            };
            transactionReference: string;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "StellarFeeBumpTransaction";
            innerTransaction: string;
            transactionReference: string;
            /** Network the signature is for. Send `network` or `blockchainKind`. One of them is required except for `Hash` requests and for `Message` requests signed with an EdDSA key; without it, the request is rejected with `400` "missing 'network' or 'blockchainKind'". */
            network?: string | undefined;
            /** Blockchain family the signature is for (for example `Evm`), when the signature is not tied to one network. Send `network` or `blockchainKind`, see `network`. */
            blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        };
        status: "Pending" | "Executing" | "Signed" | "Confirmed" | "Failed" | "Rejected";
        reason?: string | undefined;
        signature?: {
            /** The `r` component of the signature, hex encoded. */
            r: string;
            /** The `s` component of the signature, hex encoded. */
            s: string;
            /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
            recid?: number | undefined;
            /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
            encoded?: string | undefined;
        } | undefined;
        signatures?: {
            /** The `r` component of the signature, hex encoded. */
            r: string;
            /** The `s` component of the signature, hex encoded. */
            s: string;
            /** The recovery id, returned for ECDSA signatures on networks that need it to recover the signing public key. */
            recid?: number | undefined;
            /** The signature already serialized in the format the target network expects, hex encoded and ready to use directly. For EdDSA (Ed25519) networks such as Solana this is the raw 64-byte `r || s` concatenation, where `r` and `s` are each a fixed 32 bytes. It is not ASN.1/DER encoded, so no DER parsing or re-padding of the components is needed. */
            encoded?: string | undefined;
        }[] | undefined;
        signedData?: string | undefined;
        network?: string | undefined;
        txHash?: string | undefined;
        fee?: string | undefined;
        approvalId?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was requested. */
        dateRequested: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this signature request (cleared or blocked). */
        datePolicyResolved?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was signed. */
        dateSigned?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the signature was confirmed on chain. */
        dateConfirmed?: string | undefined;
        externalId?: string | undefined;
        /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
        details?: {
            [x: string]: unknown;
        } | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
    /** The underlying key of the wallet. */
    keyId: string;
};

export type ListSignaturesRequest = ListSignaturesParams & { query?: ListSignaturesQuery }

export type ListTransactionsParams = {
    /** Wallet id. */
    walletId: string;
};

export type ListTransactionsQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListTransactionsResponse = {
    /** Current page items. */
    items: {
        /** Transaction id. */
        id: string;
        /** Wallet id. */
        walletId: string;
        network: string;
        /** The user who initiated the request. */
        requester: {
            /** User id. */
            userId: string;
            /** Token id. */
            tokenId?: string | undefined;
        };
        requestBody: {
            kind: "Transaction";
            /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
            transaction: string | {};
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Psbt";
            /** The hex encoded PSBT. */
            psbt: string;
            /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
            sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "SignDocDirect";
            signDoc: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "UserOperations";
            userOperations: {
                /** The destination address or target contract. */
                to: string;
                /** The amount of native tokens to transfer in minimum denomination. */
                value?: string | undefined;
                /** ABI encoded function call data in hex format. */
                data?: string | undefined;
            }[];
            /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "FunctionCall";
            /** Function call arguments */
            call: {};
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "TransferPreapproval";
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Evm";
            to?: string | undefined;
            value?: (string | string) | undefined;
            data?: string | undefined;
            /** The current nonce of the signer EOA. */
            nonce?: (number | string | string) | undefined;
            gasLimit?: (string | string) | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "Eip1559";
            to?: string | undefined;
            value?: (string | string) | undefined;
            data?: string | undefined;
            nonce?: (number | string | string) | undefined;
            gasLimit?: (string | string) | undefined;
            maxFeePerGas?: (string | string) | undefined;
            maxPriorityFeePerGas?: (string | string) | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "CreateSolanaNonceAccounts";
            /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
            nonceAuthority?: string | undefined;
            /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
            count?: number | undefined;
            /** Priority for the bootstrap fee. Defaults to Standard. */
            priority?: ("Slow" | "Standard" | "Fast") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "AcceptInboundAsset";
            /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
            issuer?: string | undefined;
            /** Stellar asset code (1–12 ASCII alphanumeric chars). */
            assetCode?: string | undefined;
            /** XRPL IOU currency code. */
            currency?: string | undefined;
            /** Algorand Standard Asset (ASA) id. */
            assetId?: string | undefined;
            /** Hedera token entity id, e.g. "0.0.456858". */
            tokenId?: string | undefined;
            /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
            instrumentAdmin?: string | undefined;
            /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
            instrumentIds?: string[] | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "SolanaCctpBurn";
            /** Source USDC SPL mint address. */
            usdcMint: string;
            /** USDC amount to burn (6 decimals). */
            amount: string;
            /** CCTP destination domain. */
            destinationDomain: number;
            /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
            mintRecipient: string;
            /** Max fee Circle may deduct from the burn. */
            maxFee: string;
            /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
            minFinalityThreshold: number;
            /** Bind the burn to a durable nonce instead of a recent blockhash. */
            useDurableNonce?: boolean | undefined;
            /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
            feeSponsorId?: string | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "StellarCctpApprove";
            /** USDC SEP-41 issuer (G… account). */
            issuer: string;
            /** USDC asset code. */
            assetCode: string;
            /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
            amount: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "StellarCctpBurn";
            /** USDC SEP-41 issuer (G… account). */
            issuer: string;
            /** USDC asset code. */
            assetCode: string;
            /** USDC amount to burn, in Stellar-local 7-decimal units. */
            amount: string;
            /** CCTP destination domain. */
            destinationDomain: number;
            /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
            mintRecipient: string;
            /** Max fee Circle may deduct from the burn, in 7-decimal units. */
            maxFee: string;
            /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
            minFinalityThreshold: number;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "StellarCctpClaim";
            /** The attested CCTP message, hex-encoded (from Circle IRIS). */
            message: string;
            /** Circle's attestation over the message, hex-encoded. */
            attestation: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "SettleOffer";
            txHash: string;
            decision: "Accept" | "Reject";
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "ActivateAccount";
            args?: {} | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "CancelTransaction";
            txHash?: string | undefined;
            signedTx: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        } | {
            kind: "SpeedUpTransaction";
            txHash: string;
            signedTx: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
        };
        status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
        /** The reason for a failed transaction. */
        reason?: string | undefined;
        /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
        debugTrace?: unknown | undefined;
        txHash?: string | undefined;
        fee?: string | undefined;
        approvalId?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
        dateRequested: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
        datePolicyResolved?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
        dateBroadcasted?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
        dateConfirmed?: string | undefined;
        externalId?: string | undefined;
        /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
        replacementId?: string | undefined;
        /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
        details?: {
            [x: string]: unknown;
        } | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
    /** Wallet id. */
    walletId: string;
};

export type ListTransactionsRequest = ListTransactionsParams & { query?: ListTransactionsQuery }

export type ListTransfersParams = {
    /** Wallet id. */
    walletId: string;
};

export type ListTransfersQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListTransfersResponse = {
    /** Current page items. */
    items: {
        /** Transfer id. */
        id: string;
        /** The source wallet for this tranfer. */
        walletId: string;
        /** The blockchain network this transfer is on. */
        network: string;
        /** The user who initiated the request. */
        requester: {
            /** User id. */
            userId: string;
            /** Token id. */
            tokenId?: string | undefined;
        };
        requestBody: {
            kind: "Native";
            /** The destination address. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo or destination tag (supported networks only). */
            memo?: (string | "") | undefined;
            /** The priority that determines the fees paid for the transfer. All EVM compatible networks and Bitcoin support `priority`. Not supported for other networks. It uses the [estimate fees](https://docs.dfns.co/api-reference/networks/estimate-fees) API to calculate the transfer fees. When not specified, defaults to `Standard` priority. */
            priority?: ("Slow" | "Standard" | "Fast") | undefined;
            /** Whether to create the destination account on chains that require account creation (e.g., Stellar). Only valid for chains that require the receiver account to exist before transfer. */
            createDestinationAccount?: boolean | undefined;
            /** Optional field for Canton, if true it will create a transfer offer. */
            offer?: boolean | undefined;
            /** Optional field for Canton, especially useful in the context of offers */
            expiresAt?: string | undefined;
            /** Optional Solana-only flag. When `true` the SOL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). Use this for offline-signing flows where the construct → broadcast gap may exceed 90 seconds. The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
            useDurableNonce?: boolean | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
            structured?: {
                [x: string]: any;
            } | undefined;
        } | {
            kind: "Erc20";
            /** The ERC-20 contract address. */
            contract: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The priority that determines the fees paid for the transfer. */
            priority?: ("Slow" | "Standard" | "Fast") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
            structured?: {
                [x: string]: any;
            } | undefined;
        } | {
            kind: "Aip21";
            /** The asset metadata address.  */
            metadata: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Asa";
            /** The token asset id.  */
            assetId: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Asset";
            /** The token asset id.  */
            assetId: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Cip56";
            /** The instrument admin address. */
            instrumentAdmin: string;
            /** The instrument id. */
            instrumentId: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo, recorded as the transfer reason on the ledger. */
            memo?: (string | "") | undefined;
            /** If true it will create a transfer offer. */
            offer?: boolean | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Cis2";
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The token address following (https://proposals.concordium.com/CIS/cis-2.html#token-address). */
            tokenAddress: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Cis7";
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The Cis7 token identifier. */
            tokenId: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Coin";
            /** The coin identifier. */
            coin: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Erc721";
            /** The ERC-721 contract address. */
            contract: string;
            /** The destination address. */
            to: string;
            /** The token to transfer. */
            tokenId: string;
            /** The priority that determines the fees paid for the transfer. */
            priority?: ("Slow" | "Standard" | "Fast") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Erc7984";
            /** The ERC-7984 confidential token contract address. */
            contract: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The priority that determines the fees paid for the transfer. */
            priority?: ("Slow" | "Standard" | "Fast") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Hip17";
            /** The token to transfer. */
            tokenId: string;
            serialNumber: string;
            /** The destination address. */
            to: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
            maxCustomFees?: ({
                kind: "Native";
                /** The maximum fee accepted, in tinybars. */
                amount: string;
            } | {
                kind: "Hts";
                /** The token the fee is charged in. */
                tokenId: string;
                /** The maximum fee accepted, in minimum denomination. */
                amount: string;
            })[] | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Hts";
            /** The token to transfer. */
            tokenId: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo. */
            memo?: (string | "") | undefined;
            /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
            maxCustomFees?: ({
                kind: "Native";
                /** The maximum fee accepted, in tinybars. */
                amount: string;
            } | {
                kind: "Hts";
                /** The token the fee is charged in. */
                tokenId: string;
                /** The maximum fee accepted, in minimum denomination. */
                amount: string;
            })[] | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Iou";
            /** The IOU currency code. */
            currency: string;
            /** The IOU issuer address. */
            issuer: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Sep41";
            /** The asset issuer address. */
            issuer: string;
            /** The asset code. */
            assetCode: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Snip2";
            /** The SNIP-2 (ERC-20-like) contract address. */
            contract: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Snip3";
            /** The SNIP-3 (ERC-721) contract address. */
            contract: string;
            /** The destination address. */
            to: string;
            /** The token to transfer. */
            tokenId: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Spl" | "Spl2022";
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The mint account address. */
            mint: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** If `true`, pay to create the associated token account for the recipient if it doesn't exist. Defaults to `false`. */
            createDestinationAccount?: boolean | undefined;
            /** Optional. When `true` the SPL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
            useDurableNonce?: boolean | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
            structured?: {
                [x: string]: any;
            } | undefined;
        } | {
            kind: "Tep74";
            /** The destination address. */
            to: string;
            /** The Jetton master contract address. */
            master: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Trc10";
            /** The token ID. */
            tokenId: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Trc20";
            /** The smart contract address. */
            contract: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Trc721";
            /** The smart contract address. */
            contract: string;
            /** The destination address. */
            to: string;
            /** The token to transfer. */
            tokenId: string;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        } | {
            kind: "Xls33";
            /** The XLS-33 issuance identifier. */
            issuanceId: string;
            /** The destination address. */
            to: string;
            /** The amount of tokens to transfer in minimum denomination. */
            amount: string;
            /** The memo or destination tag. */
            memo?: (string | "") | undefined;
            /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
            externalId?: string | undefined;
            /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
            travelRule?: ({
                kind: "Notabene";
                beneficiaryVASPdid?: string | undefined;
                beneficiaryProof?: {
                    [x: string]: any;
                } | undefined;
                originator: {
                    [x: string]: any;
                };
                beneficiary: {
                    [x: string]: any;
                };
            } | {
                kind: "Sumsub";
                ivms101: {
                    /** IVMS101 payload version. Must be `IVMS101.2023`. */
                    version: "IVMS101.2023";
                    /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                    data: string;
                    /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                    filledFields: string[];
                };
                /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryVaspId?: string | undefined;
                /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
                beneficiaryWalletType?: "unhosted" | undefined;
            }) | undefined;
            /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
            feeSponsorId?: string | undefined;
        };
        /** Additional metadata about the transfered asset. */
        metadata: {
            asset: {
                symbol?: string | undefined;
                /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
                decimals?: number | undefined;
                /** Whether the asset is verified by DFNS as legitimate. */
                verified?: boolean | undefined;
                /** Corresponding asset price in USD at the time of transfer. */
                quotes?: {
                    [x: string]: number;
                } | undefined;
            };
        };
        /** Transfer status.
        
        | Status | Definition |
        | --- | --- |
        | `Pending` | The request is pending approval due to a policy applied to the wallet. |
        | `Executing` | The request is approved and is in the process of being executed. note this status is only set for a short time between pending and broadcasted. |
        | `Broadcasted` | The transaction has been successfully written to the mempool. |
        | `Confirmed` | The transaction has been confirmed on-chain by our indexing pipeline. |
        | `Failed` | Indicates either system failure to complete the request or the transaction failed on chain. |
        | `Rejected` | The request has been rejected by a policy approval action. | */
        status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
        /** The reason for a failed transfer. */
        reason?: string | undefined;
        /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
        debugTrace?: unknown | undefined;
        /** The blockchain transaction hash for this transfer. */
        txHash?: string | undefined;
        /** The fee paid for this transfer in minimum denomination. */
        fee?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was requested. */
        dateRequested: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transfer (cleared or blocked). */
        datePolicyResolved?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was broadcasted to the blockchain. */
        dateBroadcasted?: string | undefined;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was confirmed on chain. */
        dateConfirmed?: string | undefined;
        /** The id of the approval request if this transfer triggered a policy. */
        approvalId?: string | undefined;
        /** The external id provided at transfer creation time. */
        externalId?: string | undefined;
        /** The fee sponsor id used to pay for the transfer fees. */
        feeSponsorId?: string | undefined;
        /** The id of the replacement transaction (cancel or speed-up) issued for this transfer. */
        replacementId?: string | undefined;
        /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
        details?: {
            [x: string]: unknown;
        } | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
    /** Wallet id. */
    walletId: string;
};

export type ListTransfersRequest = ListTransfersParams & { query?: ListTransfersQuery }

export type ListWalletsQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    /** Filter by owner id or username. */
    owner?: string | undefined;
    /** @deprecated use owner instead */
    ownerId?: string | undefined;
    /** @deprecated use owner instead */
    ownerUsername?: string | undefined;
};

export type ListWalletsResponse = {
    /** Current page items. */
    items: {
        /** ID of the wallet. */
        id: string;
        /** Network this wallet is bound to. */
        network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
        /** Wallet address on its corresponding network. */
        address?: string | undefined;
        /** Details about the key underlying the wallet. */
        signingKey: {
            /** Key id. */
            id: string;
            /** The cryptographic scheme for the key. */
            scheme: "DH" | "ECDSA" | "EdDSA" | "Schnorr";
            /** The elliptic curve for the key. */
            curve: "ed25519" | "secp256k1" | "stark";
            /** Hex-encoded value of the public key. */
            publicKey: string;
            /** The end user ID the key (and wallet) is delegated to. */
            delegatedTo?: string | undefined;
            /** ID of the key store the signing key lives in (see [List Key Stores](https://docs.dfns.co/api-reference/key-stores/list-key-stores)). Use it to tell wallets apart by custody setup, for instance to scope a policy to one store with the `keyStoreId` policy filter. */
            storeId?: string | undefined;
        };
        /** Wallet status. */
        status: "Active" | "Inactive" | "Archived";
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was created. */
        dateCreated: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was deleted. */
        dateDeleted?: string | undefined;
        /** Wallet nickname. */
        name?: string | undefined;
        /** Whether the wallet is owned by an end user (non-custodial), or by your organization (custodial). */
        custodial: boolean;
        /** User-defined value that can be used to correlate the entity with an external system. */
        externalId?: string | undefined;
        /** List of tags. */
        tags: string[];
        /** @deprecated use `networkInfo.validatorId` instead. */
        validatorId?: string | undefined;
        /** Additional chain-dependent information about the wallet. Only returned by Get Wallet. */
        networkInfo?: {
            /** Confirmed Solana durable-nonce accounts owned by this wallet. */
            nonceAccounts?: string[] | undefined;
            /** Id of the validator on which the wallet is created for Canton networks. */
            validatorId?: string | undefined;
        } | undefined;
        /** The vault controlling this wallet, absent for ordinary wallets. A vault wallet is read-only, its funds move through the vault endpoints, and it carries its vault name and tags as its own. */
        vaultId?: string | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListWalletsRequest = { query?: ListWalletsQuery }

export type RejectOfferParams = {
    /** Wallet id. */
    walletId: string;
    /** Offer id. */
    offerId: string;
};

export type RejectOfferResponse = {
    /** Offer id. */
    id: string;
    /** Organization id. */
    orgId: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    kind: "Native" | "Aip21" | "Asa" | "Coin" | "Cip56" | "Erc20" | "Erc721" | "Erc7984" | "Asset" | "Hip17" | "Hts" | "Sep41" | "Spl" | "Spl2022" | "Snip2" | "Snip3" | "Tep74" | "Trc10" | "Trc20" | "Trc721" | "Cis7" | "Cis2" | "Iou" | "Xls33";
    metadata: {
        asset: {
            symbol?: string | undefined;
            /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
            decimals?: number | undefined;
            /** Whether the asset is verified by DFNS as legitimate. */
            verified?: boolean | undefined;
            /** Corresponding asset price in USD at the time of transfer. */
            quotes?: {
                [x: string]: number;
            } | undefined;
        };
    };
    txHash: string;
    status: "Pending" | "Accepted" | "Rejected" | "Withdrawn" | "Expired";
    from: string;
    to: string;
    value: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was created. */
    timestamp: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer expires. */
    expiresAt?: string | undefined;
    memo?: string | undefined;
    /** Transaction id. */
    settlementTransactionId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the offer was settled. */
    dateSettled?: string | undefined;
};

export type RejectOfferRequest = RejectOfferParams

export type SearchWalletsBody = {
    /** Text to search for. A wallet id, address, external id, transaction hash or vault id resolves to its wallets. Any other text matches wallet names: an exact name first, then names starting with the text, then looser matches such as a word inside a name or a typo. */
    q?: string | undefined;
    /** Result order. Omitted, results are ranked by relevance when q is set, by the filtered token balance with an asset filter, and newest first otherwise. assetBalance requires an asset filter, and an asset filter accepts no other sort. */
    sort?: {
        /** What to order by: 'name' (the wallet name), 'dateCreated' (when the wallet was created), or 'assetBalance' (the balance of the token in filters.asset, which requires that filter). */
        field: "name" | "dateCreated" | "assetBalance";
        /** 'asc' for ascending, 'desc' for descending. */
        direction: "asc" | "desc";
    } | undefined;
    /** Maximum number of wallets to return, up to 500. Defaults to 50. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    /** Inline each wallet's assets: 'native' returns its native asset only, 'verified' adds its verified tokens. Omit to return none. */
    includeAssets?: ("native" | "verified") | undefined;
    /** How widely to match. 'broad' (the default when omitted) matches identifiers and names, and also looks inside names and tolerates typos. 'precise' matches identifiers and names only: an exact id, an exact name, or the start of a name. It skips the fuzzy work, so it is markedly faster on a large org, but it is not a guarantee against the time limit: a search that also carries several filters can still exceed it. */
    matching?: ("precise" | "broad") | undefined;
    /** Narrows the results. A wallet is returned only if it matches every filter set here. */
    filters?: {
        /** Matches wallets on any of these networks. */
        networks?: string[] | undefined;
        /** Matches wallets in any of these statuses. Archived wallets are left out unless this list includes Archived. */
        statuses?: ("Active" | "Inactive" | "Archived")[] | undefined;
        /** Matches custodial wallets when true, and wallets that are not custodial when false. */
        custodial?: boolean | undefined;
        /** Scope results to wallets controlled by these key stores. */
        storeIds?: string[] | undefined;
        /** 'include' (default) keeps vault-controlled wallets. 'exclude' drops them from browse and text-search results, but an exact identifier still resolves: pasting a wallet id, address, transaction hash or vault id returns the wallet even when it belongs to a vault. */
        vaultWallets?: ("exclude" | "include") | undefined;
        /** Tag filter: set exactly one of hasAny or hasAll. Tags match exactly and are case sensitive. */
        tags?: {
            /** Matches wallets carrying at least one of these tags. */
            hasAny?: string[] | undefined;
            /** Matches wallets carrying every one of these tags. */
            hasAll?: string[] | undefined;
        } | undefined;
        /** Matches wallets holding a positive balance of the token. Results are ranked by that balance, or by relevance when q is set. */
        asset?: {
            /** Token symbol to filter by across networks, case insensitive, e.g. "USDC". Set either symbol or token. Resolves to verified tokens unless scope is "all". */
            symbol?: string | undefined;
            /** An exact token identified by its network and tid. Set either token or symbol. If filters.networks is also set, it must include this network. Reserved for future use: token selectors currently return HTTP 400 with details.kind UnsupportedAssetSelector. */
            token?: {
                network: string;
                /** Canonical token identifier including its kind prefix, e.g. erc20:<contract>, spl:<mint>, hts:<token-id>, or native:eth. */
                tid: string;
            } | undefined;
            /** Optional balance bounds. Set min, max, or both. */
            balance?: {
                /** Inclusive lower bound, in whole token units: "100" is 100 USDC, not its smallest unit. Fractional allowed. */
                min?: string | undefined;
                /** Inclusive upper bound, in whole token units. Fractional allowed. */
                max?: string | undefined;
            } | undefined;
            /** "verified" (default) matches staff-verified tokens only. "all" widens to every token with the symbol — unverified balances are self-reported and may be spam. */
            scope?: ("verified" | "all") | undefined;
        } | undefined;
    } | undefined;
};

export type SearchWalletsResponse = {
    /** The matches on this page, in result order. */
    items: {
        wallet: {
            /** ID of the wallet. */
            id: string;
            /** Network this wallet is bound to. */
            network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
            /** Wallet address on its corresponding network. */
            address?: string | undefined;
            /** Details about the key underlying the wallet. */
            signingKey: {
                /** Key id. */
                id: string;
                /** The cryptographic scheme for the key. */
                scheme: "DH" | "ECDSA" | "EdDSA" | "Schnorr";
                /** The elliptic curve for the key. */
                curve: "ed25519" | "secp256k1" | "stark";
                /** Hex-encoded value of the public key. */
                publicKey: string;
                /** The end user ID the key (and wallet) is delegated to. */
                delegatedTo?: string | undefined;
                /** ID of the key store the signing key lives in (see [List Key Stores](https://docs.dfns.co/api-reference/key-stores/list-key-stores)). Use it to tell wallets apart by custody setup, for instance to scope a policy to one store with the `keyStoreId` policy filter. */
                storeId?: string | undefined;
            };
            /** Wallet status. */
            status: "Active" | "Inactive" | "Archived";
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was created. */
            dateCreated: string;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was deleted. */
            dateDeleted?: string | undefined;
            /** Wallet nickname. */
            name?: string | undefined;
            /** Whether the wallet is owned by an end user (non-custodial), or by your organization (custodial). */
            custodial: boolean;
            /** User-defined value that can be used to correlate the entity with an external system. */
            externalId?: string | undefined;
            /** List of tags. */
            tags: string[];
            /** @deprecated use `networkInfo.validatorId` instead. */
            validatorId?: string | undefined;
            /** Additional chain-dependent information about the wallet. Only returned by Get Wallet. */
            networkInfo?: {
                /** Confirmed Solana durable-nonce accounts owned by this wallet. */
                nonceAccounts?: string[] | undefined;
                /** Id of the validator on which the wallet is created for Canton networks. */
                validatorId?: string | undefined;
            } | undefined;
            /** The vault controlling this wallet, absent for ordinary wallets. A vault wallet is read-only, its funds move through the vault endpoints, and it carries its vault name and tags as its own. */
            vaultId?: string | undefined;
        };
        /** The asset that matched/ranked this wallet when filters.asset is set. This is always the filtered token, even if it is unverified (and not included in assets). */
        matchedAsset?: (({
            kind: "Native";
        } | {
            kind: "Aip21";
            metadata: string;
        } | {
            kind: "Asa";
            assetId: string;
        } | {
            kind: "Cis2";
            tokenAddress: string;
        } | {
            kind: "Erc20" | "Snip2" | "Trc20";
            contract: string;
        } | {
            kind: "Erc7984";
            contract: string;
        } | {
            kind: "Hts";
            tokenId: string;
        } | {
            kind: "Iou";
            currency: string;
            issuer: string;
        } | {
            kind: "Cip56";
            instrumentId: string;
            instrumentAdmin: string;
        } | {
            kind: "Coin" | "LockedCoin";
            coin: string;
        } | {
            kind: "Xls33";
            issuanceId: string;
        } | {
            kind: "Asset";
            assetId: string;
        } | {
            kind: "Cis7";
            tokenId: string;
        } | {
            kind: "Sep41";
            issuer: string;
            assetCode: string;
        } | {
            kind: "Trc10";
            tokenId: string;
        } | {
            kind: "Spl" | "Spl2022";
            mint: string;
        } | {
            kind: "Tep74";
            master: string;
        }) & {
            /** Ticker symbol of the asset, such as ETH or USDC, when it has one. */
            symbol?: string | undefined;
            /** Number of decimals of the asset: balance divided by 10^decimals is the amount in whole units. */
            decimals: number;
            /** Whether the token is verified, by DFNS or by your organization. Unverified tokens can be spam. See [Token verification](https://docs.dfns.co/guides/verify-tokens). */
            verified?: boolean | undefined;
            /** Balance in the asset's smallest unit, as a string. */
            balance: string;
        }) | undefined;
        /** Inline assets for the wallet, populated by setting 'includeAssets' to 'native' or 'verified'. The native asset is always included (even at a zero balance); among tokens, only verified ones with a positive balance appear — unverified tokens are never listed. Please contact us to get your token verified if you want it to appear in this list. */
        assets?: ((({
            kind: "Native";
        } | {
            kind: "Aip21";
            metadata: string;
        } | {
            kind: "Asa";
            assetId: string;
        } | {
            kind: "Cis2";
            tokenAddress: string;
        } | {
            kind: "Erc20" | "Snip2" | "Trc20";
            contract: string;
        } | {
            kind: "Erc7984";
            contract: string;
        } | {
            kind: "Hts";
            tokenId: string;
        } | {
            kind: "Iou";
            currency: string;
            issuer: string;
        } | {
            kind: "Cip56";
            instrumentId: string;
            instrumentAdmin: string;
        } | {
            kind: "Coin" | "LockedCoin";
            coin: string;
        } | {
            kind: "Xls33";
            issuanceId: string;
        } | {
            kind: "Asset";
            assetId: string;
        } | {
            kind: "Cis7";
            tokenId: string;
        } | {
            kind: "Sep41";
            issuer: string;
            assetCode: string;
        } | {
            kind: "Trc10";
            tokenId: string;
        } | {
            kind: "Spl" | "Spl2022";
            mint: string;
        } | {
            kind: "Tep74";
            master: string;
        }) & {
            /** Ticker symbol of the asset, such as ETH or USDC, when it has one. */
            symbol?: string | undefined;
            /** Number of decimals of the asset: balance divided by 10^decimals is the amount in whole units. */
            decimals: number;
            /** Whether the token is verified, by DFNS or by your organization. Unverified tokens can be spam. See [Token verification](https://docs.dfns.co/guides/verify-tokens). */
            verified?: boolean | undefined;
            /** Balance in the asset's smallest unit, as a string. */
            balance: string;
        }) & {
            /** Block of the last change Dfns recorded to this balance, not of the last time Dfns checked it. */
            blockNumber: number;
        })[] | undefined;
    }[];
    /** Present when more results exist. Send it as paginationToken, with the rest of the request unchanged, to get the next page. */
    nextPageToken?: string | undefined;
    /** Present only as 'capped', and only when an internal cap decided what this search could reach. The results are a subset of the matches and paging will end before the real end of the match set. Do not read them as the closest matches: depending on which branch answered, the cap keeps either the alphabetically first matches or an arbitrary sample of them. Absent means the page is complete. Narrow the search with a longer term or one more filter to get an exact answer. */
    partial?: ("capped") | undefined;
};

export type SearchWalletsRequest = { body: SearchWalletsBody }

export type SignAndBroadcastTransactionBody = {
    kind: "Transaction";
    /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
    transaction: string | {};
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Psbt";
    /** The hex encoded PSBT. */
    psbt: string;
    /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
    sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "SignDocDirect";
    signDoc: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "UserOperations";
    userOperations: {
        /** The destination address or target contract. */
        to: string;
        /** The amount of native tokens to transfer in minimum denomination. */
        value?: string | undefined;
        /** ABI encoded function call data in hex format. */
        data?: string | undefined;
    }[];
    /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "FunctionCall";
    /** Function call arguments */
    call: {};
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "TransferPreapproval";
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Evm";
    to?: string | undefined;
    value?: (string | string) | undefined;
    data?: string | undefined;
    /** The current nonce of the signer EOA. */
    nonce?: (number | string | string) | undefined;
    gasLimit?: (string | string) | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "Eip1559";
    to?: string | undefined;
    value?: (string | string) | undefined;
    data?: string | undefined;
    nonce?: (number | string | string) | undefined;
    gasLimit?: (string | string) | undefined;
    maxFeePerGas?: (string | string) | undefined;
    maxPriorityFeePerGas?: (string | string) | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "CreateSolanaNonceAccounts";
    /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
    nonceAuthority?: string | undefined;
    /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
    count?: number | undefined;
    /** Priority for the bootstrap fee. Defaults to Standard. */
    priority?: ("Slow" | "Standard" | "Fast") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
} | {
    kind: "AcceptInboundAsset";
    /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
    issuer?: string | undefined;
    /** Stellar asset code (1–12 ASCII alphanumeric chars). */
    assetCode?: string | undefined;
    /** XRPL IOU currency code. */
    currency?: string | undefined;
    /** Algorand Standard Asset (ASA) id. */
    assetId?: string | undefined;
    /** Hedera token entity id, e.g. "0.0.456858". */
    tokenId?: string | undefined;
    /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
    instrumentAdmin?: string | undefined;
    /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
    instrumentIds?: string[] | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
};

export type SignAndBroadcastTransactionParams = {
    /** Wallet id. */
    walletId: string;
};

export type SignAndBroadcastTransactionResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type SignAndBroadcastTransactionRequest = SignAndBroadcastTransactionParams & { body: SignAndBroadcastTransactionBody }

export type BroadcastTransactionBody = SignAndBroadcastTransactionBody

export type BroadcastTransactionParams = SignAndBroadcastTransactionParams

export type BroadcastTransactionResponse = SignAndBroadcastTransactionResponse

export type BroadcastTransactionRequest = SignAndBroadcastTransactionRequest

export type SpeedUpTransactionParams = {
    /** Wallet id. */
    walletId: string;
    /** Transaction id. */
    transactionId: string;
};

export type SpeedUpTransactionResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type SpeedUpTransactionRequest = SpeedUpTransactionParams

export type SpeedUpTransferParams = {
    /** Wallet id. */
    walletId: string;
    /** Transfer id. */
    transferId: string;
};

export type SpeedUpTransferResponse = {
    /** Transaction id. */
    id: string;
    /** Wallet id. */
    walletId: string;
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Transaction";
        /** A JSON transaction object (recommended for EVM and other compatible networks) or an unsigned hex-encoded transaction. */
        transaction: string | {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Psbt";
        /** The hex encoded PSBT. */
        psbt: string;
        /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
        sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SignDocDirect";
        signDoc: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "UserOperations";
        userOperations: {
            /** The destination address or target contract. */
            to: string;
            /** The amount of native tokens to transfer in minimum denomination. */
            value?: string | undefined;
            /** ABI encoded function call data in hex format. */
            data?: string | undefined;
        }[];
        /** A fee sponsor id to sponsor the transaction fee by another wallet. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "FunctionCall";
        /** Function call arguments */
        call: {};
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "TransferPreapproval";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Evm";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        /** The current nonce of the signer EOA. */
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "Eip1559";
        to?: string | undefined;
        value?: (string | string) | undefined;
        data?: string | undefined;
        nonce?: (number | string | string) | undefined;
        gasLimit?: (string | string) | undefined;
        maxFeePerGas?: (string | string) | undefined;
        maxPriorityFeePerGas?: (string | string) | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CreateSolanaNonceAccounts";
        /** Optional Solana address. The wallet that will own the nonce accounts (be their on-chain authority). When omitted, the URL wallet bootstraps for itself. When set, the URL wallet pays the rent and signs the bootstrap, but the resulting accounts' authority is this address — used to bootstrap on behalf of an offline wallet that can't sign within the 90-second blockhash window. Must be a wallet of the same organization. */
        nonceAuthority?: string | undefined;
        /** Optional. Number of nonce accounts to create in one bootstrap transaction (1–8; capped by Solana max-tx-size budget). Defaults to 1. */
        count?: number | undefined;
        /** Priority for the bootstrap fee. Defaults to Standard. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "AcceptInboundAsset";
        /** Stellar (G-address) or XRPL (r-address) issuer of the asset. */
        issuer?: string | undefined;
        /** Stellar asset code (1–12 ASCII alphanumeric chars). */
        assetCode?: string | undefined;
        /** XRPL IOU currency code. */
        currency?: string | undefined;
        /** Algorand Standard Asset (ASA) id. */
        assetId?: string | undefined;
        /** Hedera token entity id, e.g. "0.0.456858". */
        tokenId?: string | undefined;
        /** Canton only. The instrument admin of the tokens to pre-approve: the Canton Coin admin, or a token issuer on the Digital Asset Utility registry. Omit it to pre-approve Canton Coin. */
        instrumentAdmin?: string | undefined;
        /** Canton only. The instrument ids of `instrumentAdmin` to pre-approve, up to 10. Empty or omitted pre-approves every instrument of a Utility registry admin. */
        instrumentIds?: string[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SolanaCctpBurn";
        /** Source USDC SPL mint address. */
        usdcMint: string;
        /** USDC amount to burn (6 decimals). */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn. */
        maxFee: string;
        /** CCTP min finality threshold (1000 Fast, 2000 Standard). */
        minFinalityThreshold: number;
        /** Bind the burn to a durable nonce instead of a recent blockhash. */
        useDurableNonce?: boolean | undefined;
        /** Fee sponsor that pays the burn network fee and the ephemeral event-account rent. */
        feeSponsorId?: string | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpApprove";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** Allowance for the CCTP TokenMessengerMinter, in Stellar-local 7-decimal units. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpBurn";
        /** USDC SEP-41 issuer (G… account). */
        issuer: string;
        /** USDC asset code. */
        assetCode: string;
        /** USDC amount to burn, in Stellar-local 7-decimal units. */
        amount: string;
        /** CCTP destination domain. */
        destinationDomain: number;
        /** Destination recipient as a bytes32 0x-hex value (EVM address left-padded). */
        mintRecipient: string;
        /** Max fee Circle may deduct from the burn, in 7-decimal units. */
        maxFee: string;
        /** CCTP min finality threshold (2000 Standard; Stellar has no Fast tier). */
        minFinalityThreshold: number;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "StellarCctpClaim";
        /** The attested CCTP message, hex-encoded (from Circle IRIS). */
        message: string;
        /** Circle's attestation over the message, hex-encoded. */
        attestation: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SettleOffer";
        txHash: string;
        decision: "Accept" | "Reject";
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "ActivateAccount";
        args?: {} | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "CancelTransaction";
        txHash?: string | undefined;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    } | {
        kind: "SpeedUpTransaction";
        txHash: string;
        signedTx: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
    };
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transaction. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    txHash?: string | undefined;
    fee?: string | undefined;
    approvalId?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transaction (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transaction was confirmed on chain. */
    dateConfirmed?: string | undefined;
    externalId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transaction. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type SpeedUpTransferRequest = SpeedUpTransferParams

export type TagWalletBody = {
    tags: string[];
};

export type TagWalletParams = {
    walletId: string;
};

export type TagWalletResponse = {};

export type TagWalletRequest = TagWalletParams & { body: TagWalletBody }

export type TransferAssetBody = {
    kind: "Native";
    /** The destination address. */
    to: string;
    /** The amount of native tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo or destination tag (supported networks only). */
    memo?: (string | "") | undefined;
    /** The priority that determines the fees paid for the transfer. All EVM compatible networks and Bitcoin support `priority`. Not supported for other networks. It uses the [estimate fees](https://docs.dfns.co/api-reference/networks/estimate-fees) API to calculate the transfer fees. When not specified, defaults to `Standard` priority. */
    priority?: ("Slow" | "Standard" | "Fast") | undefined;
    /** Whether to create the destination account on chains that require account creation (e.g., Stellar). Only valid for chains that require the receiver account to exist before transfer. */
    createDestinationAccount?: boolean | undefined;
    /** Optional field for Canton, if true it will create a transfer offer. */
    offer?: boolean | undefined;
    /** Optional field for Canton, especially useful in the context of offers */
    expiresAt?: string | undefined;
    /** Optional Solana-only flag. When `true` the SOL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). Use this for offline-signing flows where the construct → broadcast gap may exceed 90 seconds. The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
    useDurableNonce?: boolean | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Aip21";
    /** The asset metadata address.  */
    metadata: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Asa";
    /** The token asset id.  */
    assetId: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Asset";
    /** The token asset id.  */
    assetId: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Cip56";
    /** The instrument admin address. */
    instrumentAdmin: string;
    /** The instrument id. */
    instrumentId: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo, recorded as the transfer reason on the ledger. */
    memo?: (string | "") | undefined;
    /** If true it will create a transfer offer. */
    offer?: boolean | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Cis2";
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The token address following (https://proposals.concordium.com/CIS/cis-2.html#token-address). */
    tokenAddress: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Cis7";
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The Cis7 token identifier. */
    tokenId: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Coin";
    /** The coin identifier. */
    coin: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Erc20";
    /** The ERC-20 contract address. */
    contract: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The priority that determines the fees paid for the transfer. */
    priority?: ("Slow" | "Standard" | "Fast") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Erc721";
    /** The ERC-721 contract address. */
    contract: string;
    /** The destination address. */
    to: string;
    /** The token to transfer. */
    tokenId: string;
    /** The priority that determines the fees paid for the transfer. */
    priority?: ("Slow" | "Standard" | "Fast") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Erc7984";
    /** The ERC-7984 confidential token contract address. */
    contract: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The priority that determines the fees paid for the transfer. */
    priority?: ("Slow" | "Standard" | "Fast") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Hip17";
    /** The token to transfer. */
    tokenId: string;
    serialNumber: string;
    /** The destination address. */
    to: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
    maxCustomFees?: ({
        kind: "Native";
        /** The maximum fee accepted, in tinybars. */
        amount: string;
    } | {
        kind: "Hts";
        /** The token the fee is charged in. */
        tokenId: string;
        /** The maximum fee accepted, in minimum denomination. */
        amount: string;
    })[] | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Hts";
    /** The token to transfer. */
    tokenId: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo. */
    memo?: (string | "") | undefined;
    /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
    maxCustomFees?: ({
        kind: "Native";
        /** The maximum fee accepted, in tinybars. */
        amount: string;
    } | {
        kind: "Hts";
        /** The token the fee is charged in. */
        tokenId: string;
        /** The maximum fee accepted, in minimum denomination. */
        amount: string;
    })[] | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Iou";
    /** The IOU currency code. */
    currency: string;
    /** The IOU issuer address. */
    issuer: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Sep41";
    /** The asset issuer address. */
    issuer: string;
    /** The asset code. */
    assetCode: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Snip2";
    /** The SNIP-2 (ERC-20-like) contract address. */
    contract: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Snip3";
    /** The SNIP-3 (ERC-721) contract address. */
    contract: string;
    /** The destination address. */
    to: string;
    /** The token to transfer. */
    tokenId: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Spl" | "Spl2022";
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The mint account address. */
    mint: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** If `true`, pay to create the associated token account for the recipient if it doesn't exist. Defaults to `false`. */
    createDestinationAccount?: boolean | undefined;
    /** Optional. When `true` the SPL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
    useDurableNonce?: boolean | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Tep74";
    /** The destination address. */
    to: string;
    /** The Jetton master contract address. */
    master: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Trc10";
    /** The token ID. */
    tokenId: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Trc20";
    /** The smart contract address. */
    contract: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Trc721";
    /** The smart contract address. */
    contract: string;
    /** The destination address. */
    to: string;
    /** The token to transfer. */
    tokenId: string;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
} | {
    kind: "Xls33";
    /** The XLS-33 issuance identifier. */
    issuanceId: string;
    /** The destination address. */
    to: string;
    /** The amount of tokens to transfer in minimum denomination. */
    amount: string;
    /** The memo or destination tag. */
    memo?: (string | "") | undefined;
    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
    externalId?: string | undefined;
    /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
    travelRule?: ({
        kind: "Notabene";
        beneficiaryVASPdid?: string | undefined;
        beneficiaryProof?: {
            [x: string]: any;
        } | undefined;
        originator: {
            [x: string]: any;
        };
        beneficiary: {
            [x: string]: any;
        };
    } | {
        kind: "Sumsub";
        ivms101: {
            /** IVMS101 payload version. Must be `IVMS101.2023`. */
            version: "IVMS101.2023";
            /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
            data: string;
            /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
            filledFields: string[];
        };
        /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryVaspId?: string | undefined;
        /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
        beneficiaryWalletType?: "unhosted" | undefined;
    }) | undefined;
    /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
    feeSponsorId?: string | undefined;
};

export type TransferAssetParams = {
    /** The source wallet id (`wa-...`). */
    walletId: string;
};

export type TransferAssetResponse = {
    /** Transfer id. */
    id: string;
    /** The source wallet for this tranfer. */
    walletId: string;
    /** The blockchain network this transfer is on. */
    network: string;
    /** The user who initiated the request. */
    requester: {
        /** User id. */
        userId: string;
        /** Token id. */
        tokenId?: string | undefined;
    };
    requestBody: {
        kind: "Native";
        /** The destination address. */
        to: string;
        /** The amount of native tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag (supported networks only). */
        memo?: (string | "") | undefined;
        /** The priority that determines the fees paid for the transfer. All EVM compatible networks and Bitcoin support `priority`. Not supported for other networks. It uses the [estimate fees](https://docs.dfns.co/api-reference/networks/estimate-fees) API to calculate the transfer fees. When not specified, defaults to `Standard` priority. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** Whether to create the destination account on chains that require account creation (e.g., Stellar). Only valid for chains that require the receiver account to exist before transfer. */
        createDestinationAccount?: boolean | undefined;
        /** Optional field for Canton, if true it will create a transfer offer. */
        offer?: boolean | undefined;
        /** Optional field for Canton, especially useful in the context of offers */
        expiresAt?: string | undefined;
        /** Optional Solana-only flag. When `true` the SOL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). Use this for offline-signing flows where the construct → broadcast gap may exceed 90 seconds. The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
        useDurableNonce?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Erc20";
        /** The ERC-20 contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Aip21";
        /** The asset metadata address.  */
        metadata: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Asa";
        /** The token asset id.  */
        assetId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Asset";
        /** The token asset id.  */
        assetId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cip56";
        /** The instrument admin address. */
        instrumentAdmin: string;
        /** The instrument id. */
        instrumentId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo, recorded as the transfer reason on the ledger. */
        memo?: (string | "") | undefined;
        /** If true it will create a transfer offer. */
        offer?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cis2";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The token address following (https://proposals.concordium.com/CIS/cis-2.html#token-address). */
        tokenAddress: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Cis7";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The Cis7 token identifier. */
        tokenId: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Coin";
        /** The coin identifier. */
        coin: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Erc721";
        /** The ERC-721 contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Erc7984";
        /** The ERC-7984 confidential token contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The priority that determines the fees paid for the transfer. */
        priority?: ("Slow" | "Standard" | "Fast") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Hip17";
        /** The token to transfer. */
        tokenId: string;
        serialNumber: string;
        /** The destination address. */
        to: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
        maxCustomFees?: ({
            kind: "Native";
            /** The maximum fee accepted, in tinybars. */
            amount: string;
        } | {
            kind: "Hts";
            /** The token the fee is charged in. */
            tokenId: string;
            /** The maximum fee accepted, in minimum denomination. */
            amount: string;
        })[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Hts";
        /** The token to transfer. */
        tokenId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo. */
        memo?: (string | "") | undefined;
        /** Fixed custom fees charged to the sender on top of the transfer, in HBAR or in another HTS token, that you accept to pay. The transfer is rejected when the token charges a fixed fee not covered here. */
        maxCustomFees?: ({
            kind: "Native";
            /** The maximum fee accepted, in tinybars. */
            amount: string;
        } | {
            kind: "Hts";
            /** The token the fee is charged in. */
            tokenId: string;
            /** The maximum fee accepted, in minimum denomination. */
            amount: string;
        })[] | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Iou";
        /** The IOU currency code. */
        currency: string;
        /** The IOU issuer address. */
        issuer: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Sep41";
        /** The asset issuer address. */
        issuer: string;
        /** The asset code. */
        assetCode: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Snip2";
        /** The SNIP-2 (ERC-20-like) contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Snip3";
        /** The SNIP-3 (ERC-721) contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Spl" | "Spl2022";
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The mint account address. */
        mint: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** If `true`, pay to create the associated token account for the recipient if it doesn't exist. Defaults to `false`. */
        createDestinationAccount?: boolean | undefined;
        /** Optional. When `true` the SPL transfer is built as a durable-nonce transaction using one of the wallet's nonce accounts (picked server-side). The wallet's nonce account pool must be pre-populated via `POST /wallets/{id}/transactions` with `kind: CreateSolanaNonceAccounts`. */
        useDurableNonce?: boolean | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
        structured?: {
            [x: string]: any;
        } | undefined;
    } | {
        kind: "Tep74";
        /** The destination address. */
        to: string;
        /** The Jetton master contract address. */
        master: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc10";
        /** The token ID. */
        tokenId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc20";
        /** The smart contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Trc721";
        /** The smart contract address. */
        contract: string;
        /** The destination address. */
        to: string;
        /** The token to transfer. */
        tokenId: string;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    } | {
        kind: "Xls33";
        /** The XLS-33 issuance identifier. */
        issuanceId: string;
        /** The destination address. */
        to: string;
        /** The amount of tokens to transfer in minimum denomination. */
        amount: string;
        /** The memo or destination tag. */
        memo?: (string | "") | undefined;
        /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
        externalId?: string | undefined;
        /** A travel rule payload to associate with the transfer. (read more [here](https://docs.dfns.co/features/travel-rule)) */
        travelRule?: ({
            kind: "Notabene";
            beneficiaryVASPdid?: string | undefined;
            beneficiaryProof?: {
                [x: string]: any;
            } | undefined;
            originator: {
                [x: string]: any;
            };
            beneficiary: {
                [x: string]: any;
            };
        } | {
            kind: "Sumsub";
            ivms101: {
                /** IVMS101 payload version. Must be `IVMS101.2023`. */
                version: "IVMS101.2023";
                /** Originator and beneficiary IVMS101 data, JWS-signed then JWE-encrypted (compact serialization) with the Sumsub public key. Retrieve the key from the Sumsub travel rule public key endpoint. Dfns never decrypts this value. The cleartext payload must use the IVMS 101.2023 field names (`Originator.originatorPerson[]`, `Beneficiary.beneficiaryPerson[]`, `naturalPersonNameIdentifierType`) and include `payloadMetadata: { "payloadVersion": "101.2023" }`; without it Sumsub parses the payload as IVMS 101.2020 and silently ignores the 2023 field names. */
                data: string;
                /** IVMS101 field paths present in `data`, e.g. `Originator.originatorPerson[].naturalPerson.name.nameIdentifier[].primaryIdentifier` and `payloadMetadata.payloadVersion`. */
                filledFields: string[];
            };
            /** Sumsub id of the beneficiary VASP, for a transfer to a hosted (custodial) wallet. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryVaspId?: string | undefined;
            /** Set to `unhosted` for a transfer to a self-custody wallet, which skips VASP attribution. Set exactly one of `beneficiaryVaspId` or `beneficiaryWalletType`. */
            beneficiaryWalletType?: "unhosted" | undefined;
        }) | undefined;
        /** Id of the fee sponsor that will be used to pay for your transfer fees, it might not be available for all blockchains. (read more [here](https://docs.dfns.co/features/fee-sponsors)) */
        feeSponsorId?: string | undefined;
    };
    /** Additional metadata about the transfered asset. */
    metadata: {
        asset: {
            symbol?: string | undefined;
            /** Number of decimals used by the asset, see [this guide](https://docs.dfns.co/guides/developers/displaying-balances) for more details. */
            decimals?: number | undefined;
            /** Whether the asset is verified by DFNS as legitimate. */
            verified?: boolean | undefined;
            /** Corresponding asset price in USD at the time of transfer. */
            quotes?: {
                [x: string]: number;
            } | undefined;
        };
    };
    /** Transfer status.
    
    | Status | Definition |
    | --- | --- |
    | `Pending` | The request is pending approval due to a policy applied to the wallet. |
    | `Executing` | The request is approved and is in the process of being executed. note this status is only set for a short time between pending and broadcasted. |
    | `Broadcasted` | The transaction has been successfully written to the mempool. |
    | `Confirmed` | The transaction has been confirmed on-chain by our indexing pipeline. |
    | `Failed` | Indicates either system failure to complete the request or the transaction failed on chain. |
    | `Rejected` | The request has been rejected by a policy approval action. | */
    status: "Pending" | "Executing" | "Broadcasted" | "Confirmed" | "Failed" | "Rejected";
    /** The reason for a failed transfer. */
    reason?: string | undefined;
    /** Raw blockchain node diagnostics, when available. Omitted when the diagnostic or response size limit is exceeded. */
    debugTrace?: unknown | undefined;
    /** The blockchain transaction hash for this transfer. */
    txHash?: string | undefined;
    /** The fee paid for this transfer in minimum denomination. */
    fee?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was requested. */
    dateRequested: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When policy evaluation resolved for this transfer (cleared or blocked). */
    datePolicyResolved?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was broadcasted to the blockchain. */
    dateBroadcasted?: string | undefined;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the transfer was confirmed on chain. */
    dateConfirmed?: string | undefined;
    /** The id of the approval request if this transfer triggered a policy. */
    approvalId?: string | undefined;
    /** The external id provided at transfer creation time. */
    externalId?: string | undefined;
    /** The fee sponsor id used to pay for the transfer fees. */
    feeSponsorId?: string | undefined;
    /** The id of the replacement transaction (cancel or speed-up) issued for this transfer. */
    replacementId?: string | undefined;
    /** Structured representation of the data used to construct the signature (e.g. nonce, gas parameters). Shape is blockchain specific. */
    details?: {
        [x: string]: unknown;
    } | undefined;
};

export type TransferAssetRequest = TransferAssetParams & { body: TransferAssetBody }

export type UntagWalletBody = {
    /** List of tags. */
    tags: string[];
};

export type UntagWalletParams = {
    walletId: string;
};

export type UntagWalletResponse = {};

export type UntagWalletRequest = UntagWalletParams & { body: UntagWalletBody }

export type UpdateWalletBody = {
    name?: (string | null) | undefined;
    externalId?: (string | null) | undefined;
};

export type UpdateWalletParams = {
    walletId: string;
};

export type UpdateWalletResponse = {
    /** ID of the wallet. */
    id: string;
    /** Network this wallet is bound to. */
    network: string | ("KeyECDSA" | "KeyEdDSA" | "KeyECDSAStark");
    /** Wallet address on its corresponding network. */
    address?: string | undefined;
    /** Details about the key underlying the wallet. */
    signingKey: {
        /** Key id. */
        id: string;
        /** The cryptographic scheme for the key. */
        scheme: "DH" | "ECDSA" | "EdDSA" | "Schnorr";
        /** The elliptic curve for the key. */
        curve: "ed25519" | "secp256k1" | "stark";
        /** Hex-encoded value of the public key. */
        publicKey: string;
        /** The end user ID the key (and wallet) is delegated to. */
        delegatedTo?: string | undefined;
        /** ID of the key store the signing key lives in (see [List Key Stores](https://docs.dfns.co/api-reference/key-stores/list-key-stores)). Use it to tell wallets apart by custody setup, for instance to scope a policy to one store with the `keyStoreId` policy filter. */
        storeId?: string | undefined;
    };
    /** Wallet status. */
    status: "Active" | "Inactive" | "Archived";
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date string when wallet was deleted. */
    dateDeleted?: string | undefined;
    /** Wallet nickname. */
    name?: string | undefined;
    /** Whether the wallet is owned by an end user (non-custodial), or by your organization (custodial). */
    custodial: boolean;
    /** User-defined value that can be used to correlate the entity with an external system. */
    externalId?: string | undefined;
    /** List of tags. */
    tags: string[];
    /** @deprecated use `networkInfo.validatorId` instead. */
    validatorId?: string | undefined;
    /** Additional chain-dependent information about the wallet. Only returned by Get Wallet. */
    networkInfo?: {
        /** Confirmed Solana durable-nonce accounts owned by this wallet. */
        nonceAccounts?: string[] | undefined;
        /** Id of the validator on which the wallet is created for Canton networks. */
        validatorId?: string | undefined;
    } | undefined;
    /** The vault controlling this wallet, absent for ordinary wallets. A vault wallet is read-only, its funds move through the vault endpoints, and it carries its vault name and tags as its own. */
    vaultId?: string | undefined;
};

export type UpdateWalletRequest = UpdateWalletParams & { body: UpdateWalletBody }

