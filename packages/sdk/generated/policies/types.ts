export type CreateApprovalDecisionBody = {
    value: "Approved" | "Denied";
    reason?: string | undefined;
};

export type CreateApprovalDecisionParams = {
    approvalId: string;
};

export type CreateApprovalDecisionResponse = {
    id: string;
    initiatorId: string;
    activity: {
        kind: "Wallets:Sign";
        transferRequest?: {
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
        } | undefined;
        transactionRequest?: {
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
        } | undefined;
        signatureRequest?: {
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
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Message";
                /** An arbitrary hex encoded message. */
                message: string;
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Transaction";
                /** The unsigned hex-encoded transaction or JSON object for compatible networks */
                transaction: string | {};
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Eip191";
                /** Hex-encoded message. */
                message: string;
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Psbt";
                /** The hex encoded PSBT. */
                psbt: string;
                /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
                sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Bip322";
                /** The generic message hex encoded. */
                message: string;
                /** Defaults to Simple if not present. The formatted signature is returned in the `signedData` field in the response. */
                format?: ("Simple" | "Full") | undefined;
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "SignDocDirect";
                /** The hex encoded `SignDoc` Protobuf. */
                signDoc: string;
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "StellarFeeBumpTransaction";
                innerTransaction: string;
                transactionReference: string;
                network?: string | undefined;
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
        } | undefined;
        swapRequest?: {
            /** Swap id. */
            id: string;
            /** Id of the quote this swap is based on. */
            quoteId: string;
            /** Optional user-defined reference for this Swap. */
            reference: string | null;
            /** Id of the Dfns wallet spending the sourceAsset. */
            walletId: string;
            /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. */
            targetWalletId: string;
            /** Swap status. */
            status: "PendingPolicyApproval" | "InProgress" | "Completed" | "Failed" | "Rejected";
            /** Swap provider. */
            provider: "UniswapX" | "UniswapClassic" | "CircleCctp";
            /** Id of the fee sponsor paying network fees for this swap, if any. */
            feeSponsorId?: string | undefined;
            /** The source asset for this swap transaction. */
            quotedSourceAsset: ({
                kind: "Native";
                amount: string;
            } | {
                kind: "Erc20";
                contract: string;
                amount: string;
            } | {
                kind: "Spl";
                mint: string;
                amount: string;
            } | {
                kind: "Sep41";
                issuer: string;
                assetCode: string;
                amount: string;
            }) & {
                metadata: {
                    network: string;
                    name?: string | undefined;
                    symbol?: string | undefined;
                    decimals: number;
                    tid?: string | undefined;
                };
            };
            /** The target asset for this swap transaction. */
            quotedTargetAsset: ({
                kind: "Native";
                amount: string;
            } | {
                kind: "Erc20";
                contract: string;
                amount: string;
            } | {
                kind: "Spl";
                mint: string;
                amount: string;
            } | {
                kind: "Sep41";
                issuer: string;
                assetCode: string;
                amount: string;
            }) & {
                metadata: {
                    network: string;
                    name?: string | undefined;
                    symbol?: string | undefined;
                    decimals: number;
                    tid?: string | undefined;
                };
            };
            /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you are willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
            slippageBps: number;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the swap was initiated. */
            dateCreated: string;
            /** The full request used for initiating this swap. */
            requestBody: ({
                provider: "UniswapClassic";
                /** Quote to use for this swap. */
                quoteId: string;
                /** An optional reference for this Swap. */
                reference?: string | undefined;
                /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                walletId: string;
                /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetWalletId?: string | undefined;
                /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                sourceAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                feeSponsorId?: string | undefined;
                /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you're willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
                slippageBps: number;
            } | {
                provider: "UniswapX";
                /** Quote to use for this swap. */
                quoteId: string;
                /** An optional reference for this Swap. */
                reference?: string | undefined;
                /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                walletId: string;
                /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetWalletId?: string | undefined;
                /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                sourceAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                feeSponsorId?: string | undefined;
                /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you're willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
                slippageBps: number;
            } | {
                provider: "CircleCctp";
                /** Quote to use for this swap. */
                quoteId: string;
                /** An optional reference for this Swap. */
                reference?: string | undefined;
                /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                walletId: string;
                /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetWalletId?: string | undefined;
                /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                sourceAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                feeSponsorId?: string | undefined;
                /** The maximum fee you will accept for this CCTP transfer, in [basis points](https://en.wikipedia.org/wiki/Basis_point) (BPS) of the amount. CCTP is burn-and-mint with no price slippage; this caps the bridge/forwarding fee — which varies with chain congestion and Fast vs Standard speed — so the burn does not revert if the fee rises. One basis point equals 0.01%. */
                feeToleranceBps: number;
            }) | {};
            /** The user who initiated the request. */
            requester: {
                /** User id. */
                userId: string;
                /** Token id. */
                tokenId?: string | undefined;
            };
            /** The failure reason, if any. Only present when status is Failed. */
            failureReason?: string | undefined;
            /** Provider-specific intermediate state, only set while `status` is InProgress. Values are opaque strings — clients map them to progress bars, labels or icons as needed. For CCTP one of: `signing-permit`, `approving-source`, `burning-source`, `awaiting-source-finality`, `awaiting-attestation`, `awaiting-forwarder`, `claiming-destination`. Undefined for providers without intermediate sub-states. */
            protocolStatus?: string | undefined;
        } | undefined;
    } | {
        kind: "Wallets:IncomingTransaction";
        blockchainEvent: {
            walletId: string;
            direction: "In" | "Out";
            network: string;
            blockNumber: number;
            txHash: string;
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
        };
    } | {
        kind: "Vaults:ReleaseQuarantine";
        /** Request to release quarantined funds into the available balance. Executed immediately unless a policy requires approval, in which case it stays Pending until the approval resolves. */
        releaseQuarantineRequest: {
            /** Vault release quarantine request id. */
            id: string;
            /** Vault id. */
            vaultId: string;
            /** Vault quarantine id. */
            quarantineId: string;
            network: string;
            transactionHash: string;
            /** KYT screening result recorded for the quarantined deposit, when available. Policies of rule kind `ChainalysisQuarantineScreening` evaluate this stored result when the release is requested. */
            kytResult?: ({
                provider: "Chainalysis";
                transferReference: string;
                /** Grouping key registered with the provider ("userId" in Chainalysis terms). */
                providerUserId: string;
                /** Provider-side id of the registered transfer. */
                externalId: string;
                /** Alerts raised by the screening. Empty when nothing was flagged. */
                alerts: {
                    level: "Low" | "Medium" | "High" | "Severe";
                    categoryId: number | null;
                }[];
                exposure: {
                    /** Category of the direct counterparty. */
                    direct: {
                        categoryId: number | null;
                        name: string | null;
                    };
                };
                /** Highest alert level. Null without alerts. */
                maxAlertLevel: ("Low" | "Medium" | "High" | "Severe") | null;
            } | {
                provider: "Elliptic";
                transferReference: string;
                /** Grouping key registered with the provider ("userId" in Chainalysis terms). */
                providerUserId: string;
                /** Provider-side id of the registered transfer. */
                externalId: string;
                /** One alert per fired risk rule, with the rule's category id (an Elliptic UUID). */
                alerts: {
                    categoryId: string | null;
                }[];
                /** Elliptic's native 0-10 risk score, untranslated. Null when the analysis returned no risk data. */
                riskScore: number | null;
            }) | undefined;
            requester: {
                userId: string;
            };
            reason?: string | undefined;
            /** Set when the request was rejected (policy block or approval denial). */
            rejectionReason?: string | undefined;
            /** Vault release quarantine request status. */
            status: "Pending" | "Executed" | "Rejected";
            /** Set when the release is pending a policy approval. */
            approvalId?: string | undefined;
            dateCreated: string;
        };
    } | {
        kind: "Vaults:CreateLock";
        /** Request to lock vault funds. Executed immediately unless a policy requires approval, in which case it stays Pending until the approval resolves. */
        lockRequest: {
            /** Vault lock request id. */
            id: string;
            /** Vault id. */
            vaultId: string;
            network: string;
            tid: string;
            amount: string;
            externalId?: string | undefined;
            /** The reason or note the lock is requested with. */
            reason?: string | undefined;
            /** The address the locked funds are sent to on transfer. */
            beneficiary?: string | undefined;
            requester: {
                userId: string;
            };
            /** Set when the request was rejected (policy block or approval denial). */
            rejectionReason?: string | undefined;
            /** Vault lock request status. */
            status: "Pending" | "Executed" | "Rejected";
            /** Set when the lock creation is pending a policy approval. */
            approvalId?: string | undefined;
            /** Set when the request was executed and the lock created. */
            lockId?: string | undefined;
            dateCreated: string;
        };
    } | {
        kind: "Vaults:ReplaceLock";
        /** Request to change a lock's amount. Executes immediately unless a policy requires approval, in which case the request stays Pending until the approval resolves. On execution the lock is replaced: the existing lock is released and a new lock (newLockId) is created at the new amount. */
        lockReplaceRequest: {
            /** Vault lock replace request id. */
            id: string;
            /** Vault id. */
            vaultId: string;
            /** Vault lock id. */
            lockId: string;
            network: string;
            tid: string;
            /** The total locked amount at the time the update was requested. */
            currentAmount: string;
            /** The requested new total locked amount. */
            newAmount: string;
            /** The reason or note the update is requested with. */
            reason?: string | undefined;
            requester: {
                userId: string;
            };
            /** Set when the request was rejected (policy block or approval denial). */
            rejectionReason?: string | undefined;
            /** Vault lock request status. */
            status: "Pending" | "Executed" | "Rejected";
            /** Set when the update is pending a policy approval. */
            approvalId?: string | undefined;
            /** Set when the request was executed: the replacement lock created at the new amount. */
            newLockId?: string | undefined;
            dateCreated: string;
        };
    } | {
        kind: "Policies:Modify";
        changeRequest: {
            id: string;
            /** The user who initiated the change request. */
            requester: {
                userId: string;
                tokenId?: string | undefined;
            };
            kind: "Policy";
            operationKind: "Update";
            status: "Applied" | "Failed" | "Pending" | "Rejected";
            entityId: string;
            dateCreated: string;
            dateResolved?: string | undefined;
            approvalId?: string | undefined;
            body: {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Registry:Addresses:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Permissions:Assign";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    permissionId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Permissions:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    permissionId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Policies:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                /**
                This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
                
                One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
                
                The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
                
                The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
                
                ```json
                {
                  "action": {
                    "kind": "RequestApproval",
                    "autoRejectTimeout": 60, // minutes
                    "approvalGroups": [
                      {
                        "name": "Admins",
                        "quorum": 2, // only 2 approvers required in that group
                        "approvers": {
                          "userId": {
                            "in": ["us-...1", "us-...2", "us-...3"],
                          }
                        }
                      }
                    ],
                
                  }
                }
                ```
                
                **Don't lock yourself up**
                
                By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
                
                *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
                
                *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
                     */
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                };
                filters?: {
                    policyId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Registry:ContractSchemas:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Wallets:Sign";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                } | {
                    kind: "TransactionRecipientWhitelist";
                    configuration: {
                        /** Whitelisted recipient addresses */
                        addresses: string[];
                    };
                } | {
                    kind: "PsbtSighashWhitelist";
                    configuration: {
                        /** Whitelisted sighash types */
                        sighashTypes: (0 | 1 | 3 | 129 | 131)[];
                    };
                } | {
                    kind: "TransactionAmountLimit";
                    configuration: {
                        /** Amount limit in `currency` */
                        limit: number;
                        /** Fiat currency, currently only `USD` */
                        currency: "USD";
                    };
                } | {
                    kind: "TransactionAmountLimitNominal";
                    configuration: {
                        /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
                        assets: {
                            /** The network the asset lives on. */
                            network: string;
                            /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                            tid: string;
                            /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                            limit: string;
                        }[];
                    };
                } | {
                    kind: "TransactionAmountVelocity";
                    configuration: {
                        /** Amount limit in `currency` */
                        limit: number;
                        /** Currency for the amount limit above */
                        currency: "USD";
                        /** Time period in minutes. Minimum 1, Maximum 43,200. */
                        timeframe: number;
                    };
                } | {
                    kind: "TransactionCountVelocity";
                    configuration: {
                        /** Count limit */
                        limit: number;
                        /** Time period in minutes. Minimum 1, Maximum 43,200. */
                        timeframe: number;
                    };
                } | {
                    kind: "ChainalysisTransactionPrescreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                        addresses: {
                            categoryIds: number[];
                        };
                        /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                        
                        Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                          
                        This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                        As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                        userIdTemplate?: string | undefined;
                        fallbackBehaviours: {
                            skipUnscreenableTransaction: boolean;
                            skipUnsupportedNetwork: boolean;
                            skipUnsupportedAsset: boolean;
                            skipChainalysisFailure: boolean;
                        };
                    };
                } | {
                    kind: "EllipticTransactionPrescreening";
                    configuration: {
                        /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                        riskScoreThreshold: number;
                        triggeredRules: {
                            /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            ruleIds: string[];
                            /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            categories: string[];
                        };
                        fallbackBehaviours: {
                            /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                            skipUnscreenableTransaction: boolean;
                            /** skip requests on a network not supported yet in our Elliptic integration */
                            skipUnsupportedNetwork: boolean;
                            /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                            skipEllipticFailure: boolean;
                        };
                    };
                } | {
                    kind: "GlobalLedgerTransactionPrescreening";
                    configuration: {
                        /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
                        riskScoreThreshold: number;
                        fallbackBehaviours: {
                            /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                            skipUnscreenableTransaction: boolean;
                            /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                            skipUnsupportedNetwork: boolean;
                            /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                            skipUnsupportedAsset: boolean;
                            /** skips any errors from GlobalLedger API request */
                            skipGlobalLedgerFailure: boolean;
                        };
                    };
                } | {
                    kind: "TravelRuleTransactionPrescreening";
                    configuration: {
                        vendor: "Notabene";
                        /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                        autoTriggerTimeoutSeconds?: number;
                        /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
                        autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
                    } | {
                        vendor: "Sumsub";
                        /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                        autoTriggerTimeoutSeconds?: number;
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                } | {
                    kind: "NoAction";
                };
                filters?: {
                    walletId?: {
                        in: string[];
                    } | undefined;
                    walletTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                        hasNone?: string[] | undefined;
                    } | undefined;
                    keyId?: {
                        in: string[];
                    } | undefined;
                    keyStoreId?: {
                        in: string[];
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Wallets:IncomingTransaction";
                rule: {
                    kind: "ChainalysisTransactionScreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                        /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                        
                        Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                          
                        This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                        As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                        userIdTemplate?: string | undefined;
                        fallbackBehaviours: {
                            skipUnscreenableTransaction: boolean;
                            skipUnsupportedNetwork: boolean;
                            skipUnsupportedAsset: boolean;
                            skipChainalysisFailure: boolean;
                        };
                    };
                } | {
                    kind: "EllipticTransactionScreening";
                    configuration: {
                        /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                        riskScoreThreshold: number;
                        triggeredRules: {
                            /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            ruleIds: string[];
                            /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            categories: string[];
                        };
                    };
                };
                action: {
                    kind: "NoAction";
                };
                filters?: {
                    walletId?: {
                        in: string[];
                    } | undefined;
                    walletTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                        hasNone?: string[] | undefined;
                    } | undefined;
                    keyId?: {
                        in: string[];
                    } | undefined;
                    keyStoreId?: {
                        in: string[];
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:ReleaseQuarantine";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                } | {
                    kind: "ChainalysisQuarantineScreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:CreateLock";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:ReplaceLock";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "UserAction";
                rule: {
                    kind: "UserAction";
                    configuration: {
                        /** The user actions this rule applies to. The rule triggers on any of them. */
                        userActionKinds: string[];
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            };
        };
    } | {
        kind: "Permissions:Modify";
        changeRequest: {
            /** ID of the change request. */
            id: string;
            /** The user who initiated the change request. */
            requester: {
                userId: string;
                tokenId?: string | undefined;
            };
            /** Current status of the change request. */
            status: "Applied" | "Failed" | "Pending" | "Rejected";
            /** ID of the entity being changed. */
            entityId: string;
            /** User action of the change request. */
            userActionId?: string | undefined;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was created. */
            dateCreated: string;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was resolved. */
            dateResolved?: string | undefined;
            approvalId?: string | undefined;
            kind: "Permission";
            operationKind: "Update";
            body: {
                /** ID of the permission (also referred to as "role" in the dashboard). */
                id: string;
                /** Human-readable name of the permission (role). */
                name: string;
                /** Current status of the permission. */
                status: "Active";
                /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
                operations: string[];
                /** Whether this permission is system-managed and cannot be modified. */
                isImmutable: boolean;
                /** Whether this permission has been archived (soft-deleted). */
                isArchived: boolean;
            };
        };
    } | {
        kind: "Permissions:Assign";
        changeRequest: {
            /** ID of the change request. */
            id: string;
            /** The user who initiated the change request. */
            requester: {
                userId: string;
                tokenId?: string | undefined;
            };
            /** Current status of the change request. */
            status: "Applied" | "Failed" | "Pending" | "Rejected";
            /** ID of the entity being changed. */
            entityId: string;
            /** User action of the change request. */
            userActionId?: string | undefined;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was created. */
            dateCreated: string;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was resolved. */
            dateResolved?: string | undefined;
            approvalId?: string | undefined;
            kind: "Assignment";
            operationKind: "Create" | "Delete";
            body: {
                /** ID of the permission assignment. */
                id: string;
                /** ID of the permission (also referred to as "role" in the dashboard). */
                permissionId: string;
                /** ID of the identity the permission is assigned to. Can be a user ID, a service account ID, a personal access token (PAT) ID, or a user group ID. */
                identityId: string;
                /** Whether this assignment is system-managed and cannot be modified. */
                isImmutable: boolean;
            };
        };
    } | {
        kind: "Registry:Addresses:Modify";
        changeRequest: {
            id: string;
            kind: "Alias";
            body: {
                entityId: string;
                alias: string;
                operationKind: "Create";
                description?: string | undefined;
                values: {
                    add: {
                        network: string;
                        memo?: string | undefined;
                        value: string;
                    }[];
                };
            } | {
                entityId: string;
                alias: string;
                operationKind: "Update";
                description?: ((string | undefined) | null) | undefined;
                values: {
                    add: {
                        network: string;
                        memo?: string | undefined;
                        value: string;
                    }[];
                    remove: {
                        network: string;
                        memo?: string | undefined;
                        value: string;
                    }[];
                };
            } | {
                entityId: string;
                alias: string;
                operationKind: "Delete";
            };
        };
    } | {
        kind: "Registry:ContractSchemas:Modify";
        changeRequest: {
            id: string;
            kind: "SmartContract";
            operationKind: "Create" | "Delete";
            body: {
                id: string;
                name: string;
                description?: string | undefined;
                network: string;
                address: string;
                schema?: any | undefined;
            };
        };
    } | {
        kind: "UserAction";
        userAction: {
            id: string;
            kind: string;
            action: {
                host: string;
                method: string;
                path: string;
                params?: {
                    [x: string]: string;
                } | undefined;
                body?: unknown | undefined;
            };
        };
    };
    status: "Pending" | "Approved" | "Denied" | "Expired";
    expirationDate?: string | undefined;
    dateCreated?: string | undefined;
    dateUpdated: string;
    dateResolved?: string | undefined;
    policyEvaluations: {
        policyId: string;
        triggered: boolean;
        reason: string;
        context?: any | undefined;
    }[];
    decisions: {
        userId: string;
        date: string;
        reason: string | null;
        value: "Approved" | "Denied";
    }[];
};

export type CreateApprovalDecisionRequest = CreateApprovalDecisionParams & { body: CreateApprovalDecisionBody }

export type CreatePolicyBody = {
    name: string;
    activityKind: "Registry:Addresses:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    name: string;
    activityKind: "Permissions:Assign";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    name: string;
    activityKind: "Permissions:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    name: string;
    activityKind: "Policies:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    /**
    This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
    
    One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
    
    The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
    
    The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
    
    ```json
    {
      "action": {
        "kind": "RequestApproval",
        "autoRejectTimeout": 60, // minutes
        "approvalGroups": [
          {
            "name": "Admins",
            "quorum": 2, // only 2 approvers required in that group
            "approvers": {
              "userId": {
                "in": ["us-...1", "us-...2", "us-...3"],
              }
            }
          }
        ],
    
      }
    }
    ```
    
    **Don't lock yourself up**
    
    By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
    
    *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
    
    *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
         */
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    };
    filters?: {
        policyId: {
            in: string[];
        };
    } | undefined;
} | {
    name: string;
    activityKind: "Registry:ContractSchemas:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    name: string;
    activityKind: "Wallets:Sign";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "TransactionRecipientWhitelist";
        configuration: {
            /** Whitelisted recipient addresses */
            addresses: string[];
        };
    } | {
        kind: "PsbtSighashWhitelist";
        configuration: {
            /** Whitelisted sighash types */
            sighashTypes: (0 | 1 | 3 | 129 | 131)[];
        };
    } | {
        kind: "TransactionAmountLimit";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Fiat currency, currently only `USD` */
            currency: "USD";
        };
    } | {
        kind: "TransactionAmountLimitNominal";
        configuration: {
            /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
            assets: {
                /** The network the asset lives on. */
                network: string;
                /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                tid: string;
                /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                limit: string;
            }[];
        };
    } | {
        kind: "TransactionAmountVelocity";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Currency for the amount limit above */
            currency: "USD";
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "TransactionCountVelocity";
        configuration: {
            /** Count limit */
            limit: number;
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "ChainalysisTransactionPrescreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            addresses: {
                categoryIds: number[];
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip requests on a network not supported yet in our Elliptic integration */
                skipUnsupportedNetwork: boolean;
                /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                skipEllipticFailure: boolean;
            };
        };
    } | {
        kind: "GlobalLedgerTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
            riskScoreThreshold: number;
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                skipUnsupportedNetwork: boolean;
                /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                skipUnsupportedAsset: boolean;
                /** skips any errors from GlobalLedger API request */
                skipGlobalLedgerFailure: boolean;
            };
        };
    } | {
        kind: "TravelRuleTransactionPrescreening";
        configuration: {
            vendor: "Notabene";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
            /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
            autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
        } | {
            vendor: "Sumsub";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    } | {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Wallets:IncomingTransaction";
    rule: {
        kind: "ChainalysisTransactionScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionScreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
        };
    };
    action: {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Vaults:ReleaseQuarantine";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "ChainalysisQuarantineScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Vaults:CreateLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Vaults:ReplaceLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "UserAction";
    rule: {
        kind: "UserAction";
        configuration: {
            /** The user actions this rule applies to. The rule triggers on any of them. */
            userActionKinds: ("TagWallet" | "UntagWallet" | "CreateVerifiedAsset" | "DeleteVerifiedAsset" | "CreateToken" | "RegisterTokenIdentity" | "MintToken" | "BurnToken" | "PauseToken" | "UnpauseToken" | "FreezeTokenAccount" | "ForceTransferToken" | "AddTokenAgent" | "RemoveTokenAgent" | "PayTokenDividend" | "CreateTokenOrder" | "CreateTokenNav" | "SettleTokenOrder" | "CancelTokenOrder" | "CreateCustodianTransfer" | "AddUserGroupMembers" | "RemoveUserGroupMembers" | "UpdateUserGroup" | "DeleteUserGroup" | "CreatePermission" | "UpdatePermission" | "DeletePermission" | "AssignPermission" | "RevokePermission" | "CreatePolicy" | "UpdatePolicy" | "DeletePolicy")[];
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
};

export type CreatePolicyResponse = {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:Addresses:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Assign";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Policies:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    /**
    This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
    
    One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
    
    The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
    
    The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
    
    ```json
    {
      "action": {
        "kind": "RequestApproval",
        "autoRejectTimeout": 60, // minutes
        "approvalGroups": [
          {
            "name": "Admins",
            "quorum": 2, // only 2 approvers required in that group
            "approvers": {
              "userId": {
                "in": ["us-...1", "us-...2", "us-...3"],
              }
            }
          }
        ],
    
      }
    }
    ```
    
    **Don't lock yourself up**
    
    By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
    
    *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
    
    *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
         */
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    };
    filters?: {
        policyId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:ContractSchemas:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:Sign";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "TransactionRecipientWhitelist";
        configuration: {
            /** Whitelisted recipient addresses */
            addresses: string[];
        };
    } | {
        kind: "PsbtSighashWhitelist";
        configuration: {
            /** Whitelisted sighash types */
            sighashTypes: (0 | 1 | 3 | 129 | 131)[];
        };
    } | {
        kind: "TransactionAmountLimit";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Fiat currency, currently only `USD` */
            currency: "USD";
        };
    } | {
        kind: "TransactionAmountLimitNominal";
        configuration: {
            /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
            assets: {
                /** The network the asset lives on. */
                network: string;
                /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                tid: string;
                /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                limit: string;
            }[];
        };
    } | {
        kind: "TransactionAmountVelocity";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Currency for the amount limit above */
            currency: "USD";
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "TransactionCountVelocity";
        configuration: {
            /** Count limit */
            limit: number;
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "ChainalysisTransactionPrescreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            addresses: {
                categoryIds: number[];
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip requests on a network not supported yet in our Elliptic integration */
                skipUnsupportedNetwork: boolean;
                /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                skipEllipticFailure: boolean;
            };
        };
    } | {
        kind: "GlobalLedgerTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
            riskScoreThreshold: number;
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                skipUnsupportedNetwork: boolean;
                /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                skipUnsupportedAsset: boolean;
                /** skips any errors from GlobalLedger API request */
                skipGlobalLedgerFailure: boolean;
            };
        };
    } | {
        kind: "TravelRuleTransactionPrescreening";
        configuration: {
            vendor: "Notabene";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
            /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
            autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
        } | {
            vendor: "Sumsub";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    } | {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:IncomingTransaction";
    rule: {
        kind: "ChainalysisTransactionScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionScreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
        };
    };
    action: {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReleaseQuarantine";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "ChainalysisQuarantineScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:CreateLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReplaceLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "UserAction";
    rule: {
        kind: "UserAction";
        configuration: {
            /** The user actions this rule applies to. The rule triggers on any of them. */
            userActionKinds: string[];
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
};

export type CreatePolicyRequest = { body: CreatePolicyBody }

export type DeletePolicyParams = {
    policyId: string;
};

export type DeletePolicyResponse = {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:Addresses:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Assign";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Policies:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    /**
    This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
    
    One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
    
    The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
    
    The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
    
    ```json
    {
      "action": {
        "kind": "RequestApproval",
        "autoRejectTimeout": 60, // minutes
        "approvalGroups": [
          {
            "name": "Admins",
            "quorum": 2, // only 2 approvers required in that group
            "approvers": {
              "userId": {
                "in": ["us-...1", "us-...2", "us-...3"],
              }
            }
          }
        ],
    
      }
    }
    ```
    
    **Don't lock yourself up**
    
    By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
    
    *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
    
    *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
         */
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    };
    filters?: {
        policyId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:ContractSchemas:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:Sign";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "TransactionRecipientWhitelist";
        configuration: {
            /** Whitelisted recipient addresses */
            addresses: string[];
        };
    } | {
        kind: "PsbtSighashWhitelist";
        configuration: {
            /** Whitelisted sighash types */
            sighashTypes: (0 | 1 | 3 | 129 | 131)[];
        };
    } | {
        kind: "TransactionAmountLimit";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Fiat currency, currently only `USD` */
            currency: "USD";
        };
    } | {
        kind: "TransactionAmountLimitNominal";
        configuration: {
            /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
            assets: {
                /** The network the asset lives on. */
                network: string;
                /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                tid: string;
                /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                limit: string;
            }[];
        };
    } | {
        kind: "TransactionAmountVelocity";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Currency for the amount limit above */
            currency: "USD";
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "TransactionCountVelocity";
        configuration: {
            /** Count limit */
            limit: number;
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "ChainalysisTransactionPrescreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            addresses: {
                categoryIds: number[];
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip requests on a network not supported yet in our Elliptic integration */
                skipUnsupportedNetwork: boolean;
                /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                skipEllipticFailure: boolean;
            };
        };
    } | {
        kind: "GlobalLedgerTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
            riskScoreThreshold: number;
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                skipUnsupportedNetwork: boolean;
                /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                skipUnsupportedAsset: boolean;
                /** skips any errors from GlobalLedger API request */
                skipGlobalLedgerFailure: boolean;
            };
        };
    } | {
        kind: "TravelRuleTransactionPrescreening";
        configuration: {
            vendor: "Notabene";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
            /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
            autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
        } | {
            vendor: "Sumsub";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    } | {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:IncomingTransaction";
    rule: {
        kind: "ChainalysisTransactionScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionScreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
        };
    };
    action: {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReleaseQuarantine";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "ChainalysisQuarantineScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:CreateLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReplaceLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "UserAction";
    rule: {
        kind: "UserAction";
        configuration: {
            /** The user actions this rule applies to. The rule triggers on any of them. */
            userActionKinds: string[];
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
};

export type DeletePolicyRequest = DeletePolicyParams

export type ArchivePolicyParams = DeletePolicyParams

export type ArchivePolicyResponse = DeletePolicyResponse

export type ArchivePolicyRequest = DeletePolicyRequest

export type GetApprovalParams = {
    approvalId: string;
};

export type GetApprovalResponse = {
    id: string;
    initiatorId: string;
    activity: {
        kind: "Wallets:Sign";
        transferRequest?: {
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
        } | undefined;
        transactionRequest?: {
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
        } | undefined;
        signatureRequest?: {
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
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Message";
                /** An arbitrary hex encoded message. */
                message: string;
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Transaction";
                /** The unsigned hex-encoded transaction or JSON object for compatible networks */
                transaction: string | {};
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Eip191";
                /** Hex-encoded message. */
                message: string;
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Psbt";
                /** The hex encoded PSBT. */
                psbt: string;
                /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
                sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "Bip322";
                /** The generic message hex encoded. */
                message: string;
                /** Defaults to Simple if not present. The formatted signature is returned in the `signedData` field in the response. */
                format?: ("Simple" | "Full") | undefined;
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "SignDocDirect";
                /** The hex encoded `SignDoc` Protobuf. */
                signDoc: string;
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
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
                network?: string | undefined;
                blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                externalId?: string | undefined;
            } | {
                kind: "StellarFeeBumpTransaction";
                innerTransaction: string;
                transactionReference: string;
                network?: string | undefined;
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
        } | undefined;
        swapRequest?: {
            /** Swap id. */
            id: string;
            /** Id of the quote this swap is based on. */
            quoteId: string;
            /** Optional user-defined reference for this Swap. */
            reference: string | null;
            /** Id of the Dfns wallet spending the sourceAsset. */
            walletId: string;
            /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. */
            targetWalletId: string;
            /** Swap status. */
            status: "PendingPolicyApproval" | "InProgress" | "Completed" | "Failed" | "Rejected";
            /** Swap provider. */
            provider: "UniswapX" | "UniswapClassic" | "CircleCctp";
            /** Id of the fee sponsor paying network fees for this swap, if any. */
            feeSponsorId?: string | undefined;
            /** The source asset for this swap transaction. */
            quotedSourceAsset: ({
                kind: "Native";
                amount: string;
            } | {
                kind: "Erc20";
                contract: string;
                amount: string;
            } | {
                kind: "Spl";
                mint: string;
                amount: string;
            } | {
                kind: "Sep41";
                issuer: string;
                assetCode: string;
                amount: string;
            }) & {
                metadata: {
                    network: string;
                    name?: string | undefined;
                    symbol?: string | undefined;
                    decimals: number;
                    tid?: string | undefined;
                };
            };
            /** The target asset for this swap transaction. */
            quotedTargetAsset: ({
                kind: "Native";
                amount: string;
            } | {
                kind: "Erc20";
                contract: string;
                amount: string;
            } | {
                kind: "Spl";
                mint: string;
                amount: string;
            } | {
                kind: "Sep41";
                issuer: string;
                assetCode: string;
                amount: string;
            }) & {
                metadata: {
                    network: string;
                    name?: string | undefined;
                    symbol?: string | undefined;
                    decimals: number;
                    tid?: string | undefined;
                };
            };
            /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you are willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
            slippageBps: number;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the swap was initiated. */
            dateCreated: string;
            /** The full request used for initiating this swap. */
            requestBody: ({
                provider: "UniswapClassic";
                /** Quote to use for this swap. */
                quoteId: string;
                /** An optional reference for this Swap. */
                reference?: string | undefined;
                /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                walletId: string;
                /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetWalletId?: string | undefined;
                /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                sourceAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                feeSponsorId?: string | undefined;
                /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you're willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
                slippageBps: number;
            } | {
                provider: "UniswapX";
                /** Quote to use for this swap. */
                quoteId: string;
                /** An optional reference for this Swap. */
                reference?: string | undefined;
                /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                walletId: string;
                /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetWalletId?: string | undefined;
                /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                sourceAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                feeSponsorId?: string | undefined;
                /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you're willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
                slippageBps: number;
            } | {
                provider: "CircleCctp";
                /** Quote to use for this swap. */
                quoteId: string;
                /** An optional reference for this Swap. */
                reference?: string | undefined;
                /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                walletId: string;
                /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetWalletId?: string | undefined;
                /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                sourceAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                targetAsset: {
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                };
                /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                feeSponsorId?: string | undefined;
                /** The maximum fee you will accept for this CCTP transfer, in [basis points](https://en.wikipedia.org/wiki/Basis_point) (BPS) of the amount. CCTP is burn-and-mint with no price slippage; this caps the bridge/forwarding fee — which varies with chain congestion and Fast vs Standard speed — so the burn does not revert if the fee rises. One basis point equals 0.01%. */
                feeToleranceBps: number;
            }) | {};
            /** The user who initiated the request. */
            requester: {
                /** User id. */
                userId: string;
                /** Token id. */
                tokenId?: string | undefined;
            };
            /** The failure reason, if any. Only present when status is Failed. */
            failureReason?: string | undefined;
            /** Provider-specific intermediate state, only set while `status` is InProgress. Values are opaque strings — clients map them to progress bars, labels or icons as needed. For CCTP one of: `signing-permit`, `approving-source`, `burning-source`, `awaiting-source-finality`, `awaiting-attestation`, `awaiting-forwarder`, `claiming-destination`. Undefined for providers without intermediate sub-states. */
            protocolStatus?: string | undefined;
        } | undefined;
    } | {
        kind: "Wallets:IncomingTransaction";
        blockchainEvent: {
            walletId: string;
            direction: "In" | "Out";
            network: string;
            blockNumber: number;
            txHash: string;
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
        };
    } | {
        kind: "Vaults:ReleaseQuarantine";
        /** Request to release quarantined funds into the available balance. Executed immediately unless a policy requires approval, in which case it stays Pending until the approval resolves. */
        releaseQuarantineRequest: {
            /** Vault release quarantine request id. */
            id: string;
            /** Vault id. */
            vaultId: string;
            /** Vault quarantine id. */
            quarantineId: string;
            network: string;
            transactionHash: string;
            /** KYT screening result recorded for the quarantined deposit, when available. Policies of rule kind `ChainalysisQuarantineScreening` evaluate this stored result when the release is requested. */
            kytResult?: ({
                provider: "Chainalysis";
                transferReference: string;
                /** Grouping key registered with the provider ("userId" in Chainalysis terms). */
                providerUserId: string;
                /** Provider-side id of the registered transfer. */
                externalId: string;
                /** Alerts raised by the screening. Empty when nothing was flagged. */
                alerts: {
                    level: "Low" | "Medium" | "High" | "Severe";
                    categoryId: number | null;
                }[];
                exposure: {
                    /** Category of the direct counterparty. */
                    direct: {
                        categoryId: number | null;
                        name: string | null;
                    };
                };
                /** Highest alert level. Null without alerts. */
                maxAlertLevel: ("Low" | "Medium" | "High" | "Severe") | null;
            } | {
                provider: "Elliptic";
                transferReference: string;
                /** Grouping key registered with the provider ("userId" in Chainalysis terms). */
                providerUserId: string;
                /** Provider-side id of the registered transfer. */
                externalId: string;
                /** One alert per fired risk rule, with the rule's category id (an Elliptic UUID). */
                alerts: {
                    categoryId: string | null;
                }[];
                /** Elliptic's native 0-10 risk score, untranslated. Null when the analysis returned no risk data. */
                riskScore: number | null;
            }) | undefined;
            requester: {
                userId: string;
            };
            reason?: string | undefined;
            /** Set when the request was rejected (policy block or approval denial). */
            rejectionReason?: string | undefined;
            /** Vault release quarantine request status. */
            status: "Pending" | "Executed" | "Rejected";
            /** Set when the release is pending a policy approval. */
            approvalId?: string | undefined;
            dateCreated: string;
        };
    } | {
        kind: "Vaults:CreateLock";
        /** Request to lock vault funds. Executed immediately unless a policy requires approval, in which case it stays Pending until the approval resolves. */
        lockRequest: {
            /** Vault lock request id. */
            id: string;
            /** Vault id. */
            vaultId: string;
            network: string;
            tid: string;
            amount: string;
            externalId?: string | undefined;
            /** The reason or note the lock is requested with. */
            reason?: string | undefined;
            /** The address the locked funds are sent to on transfer. */
            beneficiary?: string | undefined;
            requester: {
                userId: string;
            };
            /** Set when the request was rejected (policy block or approval denial). */
            rejectionReason?: string | undefined;
            /** Vault lock request status. */
            status: "Pending" | "Executed" | "Rejected";
            /** Set when the lock creation is pending a policy approval. */
            approvalId?: string | undefined;
            /** Set when the request was executed and the lock created. */
            lockId?: string | undefined;
            dateCreated: string;
        };
    } | {
        kind: "Vaults:ReplaceLock";
        /** Request to change a lock's amount. Executes immediately unless a policy requires approval, in which case the request stays Pending until the approval resolves. On execution the lock is replaced: the existing lock is released and a new lock (newLockId) is created at the new amount. */
        lockReplaceRequest: {
            /** Vault lock replace request id. */
            id: string;
            /** Vault id. */
            vaultId: string;
            /** Vault lock id. */
            lockId: string;
            network: string;
            tid: string;
            /** The total locked amount at the time the update was requested. */
            currentAmount: string;
            /** The requested new total locked amount. */
            newAmount: string;
            /** The reason or note the update is requested with. */
            reason?: string | undefined;
            requester: {
                userId: string;
            };
            /** Set when the request was rejected (policy block or approval denial). */
            rejectionReason?: string | undefined;
            /** Vault lock request status. */
            status: "Pending" | "Executed" | "Rejected";
            /** Set when the update is pending a policy approval. */
            approvalId?: string | undefined;
            /** Set when the request was executed: the replacement lock created at the new amount. */
            newLockId?: string | undefined;
            dateCreated: string;
        };
    } | {
        kind: "Policies:Modify";
        changeRequest: {
            id: string;
            /** The user who initiated the change request. */
            requester: {
                userId: string;
                tokenId?: string | undefined;
            };
            kind: "Policy";
            operationKind: "Update";
            status: "Applied" | "Failed" | "Pending" | "Rejected";
            entityId: string;
            dateCreated: string;
            dateResolved?: string | undefined;
            approvalId?: string | undefined;
            body: {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Registry:Addresses:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Permissions:Assign";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    permissionId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Permissions:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    permissionId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Policies:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                /**
                This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
                
                One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
                
                The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
                
                The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
                
                ```json
                {
                  "action": {
                    "kind": "RequestApproval",
                    "autoRejectTimeout": 60, // minutes
                    "approvalGroups": [
                      {
                        "name": "Admins",
                        "quorum": 2, // only 2 approvers required in that group
                        "approvers": {
                          "userId": {
                            "in": ["us-...1", "us-...2", "us-...3"],
                          }
                        }
                      }
                    ],
                
                  }
                }
                ```
                
                **Don't lock yourself up**
                
                By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
                
                *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
                
                *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
                     */
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                };
                filters?: {
                    policyId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Registry:ContractSchemas:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Wallets:Sign";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                } | {
                    kind: "TransactionRecipientWhitelist";
                    configuration: {
                        /** Whitelisted recipient addresses */
                        addresses: string[];
                    };
                } | {
                    kind: "PsbtSighashWhitelist";
                    configuration: {
                        /** Whitelisted sighash types */
                        sighashTypes: (0 | 1 | 3 | 129 | 131)[];
                    };
                } | {
                    kind: "TransactionAmountLimit";
                    configuration: {
                        /** Amount limit in `currency` */
                        limit: number;
                        /** Fiat currency, currently only `USD` */
                        currency: "USD";
                    };
                } | {
                    kind: "TransactionAmountLimitNominal";
                    configuration: {
                        /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
                        assets: {
                            /** The network the asset lives on. */
                            network: string;
                            /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                            tid: string;
                            /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                            limit: string;
                        }[];
                    };
                } | {
                    kind: "TransactionAmountVelocity";
                    configuration: {
                        /** Amount limit in `currency` */
                        limit: number;
                        /** Currency for the amount limit above */
                        currency: "USD";
                        /** Time period in minutes. Minimum 1, Maximum 43,200. */
                        timeframe: number;
                    };
                } | {
                    kind: "TransactionCountVelocity";
                    configuration: {
                        /** Count limit */
                        limit: number;
                        /** Time period in minutes. Minimum 1, Maximum 43,200. */
                        timeframe: number;
                    };
                } | {
                    kind: "ChainalysisTransactionPrescreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                        addresses: {
                            categoryIds: number[];
                        };
                        /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                        
                        Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                          
                        This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                        As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                        userIdTemplate?: string | undefined;
                        fallbackBehaviours: {
                            skipUnscreenableTransaction: boolean;
                            skipUnsupportedNetwork: boolean;
                            skipUnsupportedAsset: boolean;
                            skipChainalysisFailure: boolean;
                        };
                    };
                } | {
                    kind: "EllipticTransactionPrescreening";
                    configuration: {
                        /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                        riskScoreThreshold: number;
                        triggeredRules: {
                            /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            ruleIds: string[];
                            /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            categories: string[];
                        };
                        fallbackBehaviours: {
                            /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                            skipUnscreenableTransaction: boolean;
                            /** skip requests on a network not supported yet in our Elliptic integration */
                            skipUnsupportedNetwork: boolean;
                            /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                            skipEllipticFailure: boolean;
                        };
                    };
                } | {
                    kind: "GlobalLedgerTransactionPrescreening";
                    configuration: {
                        /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
                        riskScoreThreshold: number;
                        fallbackBehaviours: {
                            /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                            skipUnscreenableTransaction: boolean;
                            /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                            skipUnsupportedNetwork: boolean;
                            /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                            skipUnsupportedAsset: boolean;
                            /** skips any errors from GlobalLedger API request */
                            skipGlobalLedgerFailure: boolean;
                        };
                    };
                } | {
                    kind: "TravelRuleTransactionPrescreening";
                    configuration: {
                        vendor: "Notabene";
                        /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                        autoTriggerTimeoutSeconds?: number;
                        /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
                        autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
                    } | {
                        vendor: "Sumsub";
                        /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                        autoTriggerTimeoutSeconds?: number;
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                } | {
                    kind: "NoAction";
                };
                filters?: {
                    walletId?: {
                        in: string[];
                    } | undefined;
                    walletTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                        hasNone?: string[] | undefined;
                    } | undefined;
                    keyId?: {
                        in: string[];
                    } | undefined;
                    keyStoreId?: {
                        in: string[];
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Wallets:IncomingTransaction";
                rule: {
                    kind: "ChainalysisTransactionScreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                        /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                        
                        Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                          
                        This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                        As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                        userIdTemplate?: string | undefined;
                        fallbackBehaviours: {
                            skipUnscreenableTransaction: boolean;
                            skipUnsupportedNetwork: boolean;
                            skipUnsupportedAsset: boolean;
                            skipChainalysisFailure: boolean;
                        };
                    };
                } | {
                    kind: "EllipticTransactionScreening";
                    configuration: {
                        /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                        riskScoreThreshold: number;
                        triggeredRules: {
                            /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            ruleIds: string[];
                            /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            categories: string[];
                        };
                    };
                };
                action: {
                    kind: "NoAction";
                };
                filters?: {
                    walletId?: {
                        in: string[];
                    } | undefined;
                    walletTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                        hasNone?: string[] | undefined;
                    } | undefined;
                    keyId?: {
                        in: string[];
                    } | undefined;
                    keyStoreId?: {
                        in: string[];
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:ReleaseQuarantine";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                } | {
                    kind: "ChainalysisQuarantineScreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:CreateLock";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:ReplaceLock";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "UserAction";
                rule: {
                    kind: "UserAction";
                    configuration: {
                        /** The user actions this rule applies to. The rule triggers on any of them. */
                        userActionKinds: string[];
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            };
        };
    } | {
        kind: "Permissions:Modify";
        changeRequest: {
            /** ID of the change request. */
            id: string;
            /** The user who initiated the change request. */
            requester: {
                userId: string;
                tokenId?: string | undefined;
            };
            /** Current status of the change request. */
            status: "Applied" | "Failed" | "Pending" | "Rejected";
            /** ID of the entity being changed. */
            entityId: string;
            /** User action of the change request. */
            userActionId?: string | undefined;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was created. */
            dateCreated: string;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was resolved. */
            dateResolved?: string | undefined;
            approvalId?: string | undefined;
            kind: "Permission";
            operationKind: "Update";
            body: {
                /** ID of the permission (also referred to as "role" in the dashboard). */
                id: string;
                /** Human-readable name of the permission (role). */
                name: string;
                /** Current status of the permission. */
                status: "Active";
                /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
                operations: string[];
                /** Whether this permission is system-managed and cannot be modified. */
                isImmutable: boolean;
                /** Whether this permission has been archived (soft-deleted). */
                isArchived: boolean;
            };
        };
    } | {
        kind: "Permissions:Assign";
        changeRequest: {
            /** ID of the change request. */
            id: string;
            /** The user who initiated the change request. */
            requester: {
                userId: string;
                tokenId?: string | undefined;
            };
            /** Current status of the change request. */
            status: "Applied" | "Failed" | "Pending" | "Rejected";
            /** ID of the entity being changed. */
            entityId: string;
            /** User action of the change request. */
            userActionId?: string | undefined;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was created. */
            dateCreated: string;
            /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was resolved. */
            dateResolved?: string | undefined;
            approvalId?: string | undefined;
            kind: "Assignment";
            operationKind: "Create" | "Delete";
            body: {
                /** ID of the permission assignment. */
                id: string;
                /** ID of the permission (also referred to as "role" in the dashboard). */
                permissionId: string;
                /** ID of the identity the permission is assigned to. Can be a user ID, a service account ID, a personal access token (PAT) ID, or a user group ID. */
                identityId: string;
                /** Whether this assignment is system-managed and cannot be modified. */
                isImmutable: boolean;
            };
        };
    } | {
        kind: "Registry:Addresses:Modify";
        changeRequest: {
            id: string;
            kind: "Alias";
            body: {
                entityId: string;
                alias: string;
                operationKind: "Create";
                description?: string | undefined;
                values: {
                    add: {
                        network: string;
                        memo?: string | undefined;
                        value: string;
                    }[];
                };
            } | {
                entityId: string;
                alias: string;
                operationKind: "Update";
                description?: ((string | undefined) | null) | undefined;
                values: {
                    add: {
                        network: string;
                        memo?: string | undefined;
                        value: string;
                    }[];
                    remove: {
                        network: string;
                        memo?: string | undefined;
                        value: string;
                    }[];
                };
            } | {
                entityId: string;
                alias: string;
                operationKind: "Delete";
            };
        };
    } | {
        kind: "Registry:ContractSchemas:Modify";
        changeRequest: {
            id: string;
            kind: "SmartContract";
            operationKind: "Create" | "Delete";
            body: {
                id: string;
                name: string;
                description?: string | undefined;
                network: string;
                address: string;
                schema?: any | undefined;
            };
        };
    } | {
        kind: "UserAction";
        userAction: {
            id: string;
            kind: string;
            action: {
                host: string;
                method: string;
                path: string;
                params?: {
                    [x: string]: string;
                } | undefined;
                body?: unknown | undefined;
            };
        };
    };
    status: "Pending" | "Approved" | "Denied" | "Expired";
    expirationDate?: string | undefined;
    dateCreated?: string | undefined;
    dateUpdated: string;
    dateResolved?: string | undefined;
    policyEvaluations: {
        policyId: string;
        triggered: boolean;
        reason: string;
        context?: any | undefined;
    }[];
    decisions: {
        userId: string;
        date: string;
        reason: string | null;
        value: "Approved" | "Denied";
    }[];
};

export type GetApprovalRequest = GetApprovalParams

export type GetPolicyParams = {
    policyId: string;
};

export type GetPolicyResponse = ({
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:Addresses:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Assign";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Policies:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    /**
    This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
    
    One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
    
    The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
    
    The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
    
    ```json
    {
      "action": {
        "kind": "RequestApproval",
        "autoRejectTimeout": 60, // minutes
        "approvalGroups": [
          {
            "name": "Admins",
            "quorum": 2, // only 2 approvers required in that group
            "approvers": {
              "userId": {
                "in": ["us-...1", "us-...2", "us-...3"],
              }
            }
          }
        ],
    
      }
    }
    ```
    
    **Don't lock yourself up**
    
    By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
    
    *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
    
    *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
         */
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    };
    filters?: {
        policyId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:ContractSchemas:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:Sign";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "TransactionRecipientWhitelist";
        configuration: {
            /** Whitelisted recipient addresses */
            addresses: string[];
        };
    } | {
        kind: "PsbtSighashWhitelist";
        configuration: {
            /** Whitelisted sighash types */
            sighashTypes: (0 | 1 | 3 | 129 | 131)[];
        };
    } | {
        kind: "TransactionAmountLimit";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Fiat currency, currently only `USD` */
            currency: "USD";
        };
    } | {
        kind: "TransactionAmountLimitNominal";
        configuration: {
            /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
            assets: {
                /** The network the asset lives on. */
                network: string;
                /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                tid: string;
                /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                limit: string;
            }[];
        };
    } | {
        kind: "TransactionAmountVelocity";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Currency for the amount limit above */
            currency: "USD";
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "TransactionCountVelocity";
        configuration: {
            /** Count limit */
            limit: number;
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "ChainalysisTransactionPrescreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            addresses: {
                categoryIds: number[];
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip requests on a network not supported yet in our Elliptic integration */
                skipUnsupportedNetwork: boolean;
                /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                skipEllipticFailure: boolean;
            };
        };
    } | {
        kind: "GlobalLedgerTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
            riskScoreThreshold: number;
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                skipUnsupportedNetwork: boolean;
                /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                skipUnsupportedAsset: boolean;
                /** skips any errors from GlobalLedger API request */
                skipGlobalLedgerFailure: boolean;
            };
        };
    } | {
        kind: "TravelRuleTransactionPrescreening";
        configuration: {
            vendor: "Notabene";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
            /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
            autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
        } | {
            vendor: "Sumsub";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    } | {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:IncomingTransaction";
    rule: {
        kind: "ChainalysisTransactionScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionScreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
        };
    };
    action: {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReleaseQuarantine";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "ChainalysisQuarantineScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:CreateLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReplaceLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "UserAction";
    rule: {
        kind: "UserAction";
        configuration: {
            /** The user actions this rule applies to. The rule triggers on any of them. */
            userActionKinds: string[];
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
}) & {
    pendingChangeRequest?: {
        id: string;
        /** The user who initiated the change request. */
        requester: {
            userId: string;
            tokenId?: string | undefined;
        };
        kind: "Policy";
        operationKind: "Update";
        status: "Applied" | "Failed" | "Pending" | "Rejected";
        entityId: string;
        dateCreated: string;
        dateResolved?: string | undefined;
        approvalId?: string | undefined;
        body: {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Registry:Addresses:Modify";
            /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {} | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Permissions:Assign";
            /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {
                permissionId: {
                    in: string[];
                };
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Permissions:Modify";
            /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {
                permissionId: {
                    in: string[];
                };
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Policies:Modify";
            /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            };
            /**
            This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
            
            One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
            
            The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
            
            The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
            
            ```json
            {
              "action": {
                "kind": "RequestApproval",
                "autoRejectTimeout": 60, // minutes
                "approvalGroups": [
                  {
                    "name": "Admins",
                    "quorum": 2, // only 2 approvers required in that group
                    "approvers": {
                      "userId": {
                        "in": ["us-...1", "us-...2", "us-...3"],
                      }
                    }
                  }
                ],
            
              }
            }
            ```
            
            **Don't lock yourself up**
            
            By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
            
            *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
            
            *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
                 */
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            };
            filters?: {
                policyId: {
                    in: string[];
                };
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Registry:ContractSchemas:Modify";
            /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {} | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Wallets:Sign";
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            } | {
                kind: "TransactionRecipientWhitelist";
                configuration: {
                    /** Whitelisted recipient addresses */
                    addresses: string[];
                };
            } | {
                kind: "PsbtSighashWhitelist";
                configuration: {
                    /** Whitelisted sighash types */
                    sighashTypes: (0 | 1 | 3 | 129 | 131)[];
                };
            } | {
                kind: "TransactionAmountLimit";
                configuration: {
                    /** Amount limit in `currency` */
                    limit: number;
                    /** Fiat currency, currently only `USD` */
                    currency: "USD";
                };
            } | {
                kind: "TransactionAmountLimitNominal";
                configuration: {
                    /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
                    assets: {
                        /** The network the asset lives on. */
                        network: string;
                        /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                        tid: string;
                        /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                        limit: string;
                    }[];
                };
            } | {
                kind: "TransactionAmountVelocity";
                configuration: {
                    /** Amount limit in `currency` */
                    limit: number;
                    /** Currency for the amount limit above */
                    currency: "USD";
                    /** Time period in minutes. Minimum 1, Maximum 43,200. */
                    timeframe: number;
                };
            } | {
                kind: "TransactionCountVelocity";
                configuration: {
                    /** Count limit */
                    limit: number;
                    /** Time period in minutes. Minimum 1, Maximum 43,200. */
                    timeframe: number;
                };
            } | {
                kind: "ChainalysisTransactionPrescreening";
                configuration: {
                    alerts: {
                        alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                        categoryIds: number[];
                    };
                    exposures: {
                        direct: {
                            categoryIds: number[];
                        };
                    };
                    addresses: {
                        categoryIds: number[];
                    };
                    /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                    
                    Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                      
                    This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                    As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                    userIdTemplate?: string | undefined;
                    fallbackBehaviours: {
                        skipUnscreenableTransaction: boolean;
                        skipUnsupportedNetwork: boolean;
                        skipUnsupportedAsset: boolean;
                        skipChainalysisFailure: boolean;
                    };
                };
            } | {
                kind: "EllipticTransactionPrescreening";
                configuration: {
                    /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                    riskScoreThreshold: number;
                    triggeredRules: {
                        /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                        ruleIds: string[];
                        /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                        categories: string[];
                    };
                    fallbackBehaviours: {
                        /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                        skipUnscreenableTransaction: boolean;
                        /** skip requests on a network not supported yet in our Elliptic integration */
                        skipUnsupportedNetwork: boolean;
                        /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                        skipEllipticFailure: boolean;
                    };
                };
            } | {
                kind: "GlobalLedgerTransactionPrescreening";
                configuration: {
                    /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
                    riskScoreThreshold: number;
                    fallbackBehaviours: {
                        /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                        skipUnscreenableTransaction: boolean;
                        /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                        skipUnsupportedNetwork: boolean;
                        /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                        skipUnsupportedAsset: boolean;
                        /** skips any errors from GlobalLedger API request */
                        skipGlobalLedgerFailure: boolean;
                    };
                };
            } | {
                kind: "TravelRuleTransactionPrescreening";
                configuration: {
                    vendor: "Notabene";
                    /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                    autoTriggerTimeoutSeconds?: number;
                    /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
                    autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
                } | {
                    vendor: "Sumsub";
                    /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                    autoTriggerTimeoutSeconds?: number;
                };
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            } | {
                kind: "NoAction";
            };
            filters?: {
                walletId?: {
                    in: string[];
                } | undefined;
                walletTags?: {
                    hasAny?: string[] | undefined;
                    hasAll?: string[] | undefined;
                    hasNone?: string[] | undefined;
                } | undefined;
                keyId?: {
                    in: string[];
                } | undefined;
                keyStoreId?: {
                    in: string[];
                } | undefined;
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Wallets:IncomingTransaction";
            rule: {
                kind: "ChainalysisTransactionScreening";
                configuration: {
                    alerts: {
                        alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                        categoryIds: number[];
                    };
                    exposures: {
                        direct: {
                            categoryIds: number[];
                        };
                    };
                    /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                    
                    Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                      
                    This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                    As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                    userIdTemplate?: string | undefined;
                    fallbackBehaviours: {
                        skipUnscreenableTransaction: boolean;
                        skipUnsupportedNetwork: boolean;
                        skipUnsupportedAsset: boolean;
                        skipChainalysisFailure: boolean;
                    };
                };
            } | {
                kind: "EllipticTransactionScreening";
                configuration: {
                    /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                    riskScoreThreshold: number;
                    triggeredRules: {
                        /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                        ruleIds: string[];
                        /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                        categories: string[];
                    };
                };
            };
            action: {
                kind: "NoAction";
            };
            filters?: {
                walletId?: {
                    in: string[];
                } | undefined;
                walletTags?: {
                    hasAny?: string[] | undefined;
                    hasAll?: string[] | undefined;
                    hasNone?: string[] | undefined;
                } | undefined;
                keyId?: {
                    in: string[];
                } | undefined;
                keyStoreId?: {
                    in: string[];
                } | undefined;
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Vaults:ReleaseQuarantine";
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            } | {
                kind: "ChainalysisQuarantineScreening";
                configuration: {
                    alerts: {
                        alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                        categoryIds: number[];
                    };
                    exposures: {
                        direct: {
                            categoryIds: number[];
                        };
                    };
                };
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {
                vaultId?: {
                    in: string[];
                } | undefined;
                vaultTags?: {
                    hasAny?: string[] | undefined;
                    hasAll?: string[] | undefined;
                } | undefined;
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Vaults:CreateLock";
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {
                vaultId?: {
                    in: string[];
                } | undefined;
                vaultTags?: {
                    hasAny?: string[] | undefined;
                    hasAll?: string[] | undefined;
                } | undefined;
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "Vaults:ReplaceLock";
            rule: {
                kind: "AlwaysTrigger";
                configuration?: {} | undefined;
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {
                vaultId?: {
                    in: string[];
                } | undefined;
                vaultTags?: {
                    hasAny?: string[] | undefined;
                    hasAll?: string[] | undefined;
                } | undefined;
            } | undefined;
        } | {
            id: string;
            name: string;
            status: "Active" | "Archived";
            dateCreated?: string | undefined;
            dateUpdated?: string | undefined;
            activityKind: "UserAction";
            rule: {
                kind: "UserAction";
                configuration: {
                    /** The user actions this rule applies to. The rule triggers on any of them. */
                    userActionKinds: string[];
                };
            };
            action: {
                kind: "RequestApproval";
                approvalGroups: {
                    name?: string | undefined;
                    quorum: number;
                    approvers: {
                        /** Users and service accounts who may approve. */
                        userId?: {
                            in: string[];
                        } | undefined;
                        /** User groups whose members may approve. */
                        userGroupId?: {
                            in: string[];
                        } | undefined;
                    };
                    /** Whether the initiator of the activity can participate in the approval. */
                    initiatorCanApprove?: boolean | undefined;
                    /** Whether service accounts can participate in the approval for this group. */
                    serviceAccountsCanApprove?: boolean | undefined;
                }[];
                autoRejectTimeout?: (number | undefined) | null;
            } | {
                kind: "Block";
            };
            filters?: {} | undefined;
        };
    } | undefined;
};

export type GetPolicyRequest = GetPolicyParams

export type GetSumsubTravelRulePublicKeyResponse = {
    kty: "RSA";
    kid: string;
    n: string;
    e: string;
    use?: string | undefined;
};

export type ListApprovalsQuery = {
    limit?: string | undefined;
    paginationToken?: string | undefined;
    status?: ("Pending" | "Approved" | "Denied" | "Expired") | undefined;
    initiatorId?: string | undefined;
    approverId?: string | undefined;
};

export type ListApprovalsResponse = {
    /** Current page items. */
    items: {
        id: string;
        initiatorId: string;
        activity: {
            kind: "Wallets:Sign";
            transferRequest?: {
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key. (read more [here](https://docs.dfns.co/api-reference/idempotency)) */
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
            } | undefined;
            transactionRequest?: {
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
            } | undefined;
            signatureRequest?: {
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
                    network?: string | undefined;
                    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                    externalId?: string | undefined;
                } | {
                    kind: "Message";
                    /** An arbitrary hex encoded message. */
                    message: string;
                    network?: string | undefined;
                    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                    externalId?: string | undefined;
                } | {
                    kind: "Transaction";
                    /** The unsigned hex-encoded transaction or JSON object for compatible networks */
                    transaction: string | {};
                    network?: string | undefined;
                    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                    externalId?: string | undefined;
                } | {
                    kind: "Eip191";
                    /** Hex-encoded message. */
                    message: string;
                    network?: string | undefined;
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
                    network?: string | undefined;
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
                    network?: string | undefined;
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
                    network?: string | undefined;
                    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                    externalId?: string | undefined;
                } | {
                    kind: "Psbt";
                    /** The hex encoded PSBT. */
                    psbt: string;
                    /** Sighash types the inputs may be flagged with, on top of SIGHASH_DEFAULT (0) and SIGHASH_ALL (1) which are always allowed: an input the key signs flagged with any other type is rejected. On Bitcoin Cash the FORKID flag is implied. */
                    sighashTypes?: (0 | 1 | 3 | 129 | 131)[] | undefined;
                    network?: string | undefined;
                    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                    externalId?: string | undefined;
                } | {
                    kind: "Bip322";
                    /** The generic message hex encoded. */
                    message: string;
                    /** Defaults to Simple if not present. The formatted signature is returned in the `signedData` field in the response. */
                    format?: ("Simple" | "Full") | undefined;
                    network?: string | undefined;
                    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                    externalId?: string | undefined;
                } | {
                    kind: "SignDocDirect";
                    /** The hex encoded `SignDoc` Protobuf. */
                    signDoc: string;
                    network?: string | undefined;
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
                    network?: string | undefined;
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
                    network?: string | undefined;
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
                    network?: string | undefined;
                    blockchainKind?: ("Algorand" | "Aptos" | "Bitcoin" | "BitcoinCash" | "Canton" | "Cardano" | "Concordium" | "Cosmos" | "Evm" | "Hedera" | "Icp" | "Iota" | "Kaspa" | "Near" | "Polymesh" | "Solana" | "Starknet" | "Stellar" | "Substrate" | "Sui" | "Tezos" | "Ton" | "Tron" | "Xrpl") | undefined;
                    /** A unique ID from your system. It can be leveraged to be used as an idempotency key (read more [here](https://docs.dfns.co/api-reference/idempotency)). */
                    externalId?: string | undefined;
                } | {
                    kind: "StellarFeeBumpTransaction";
                    innerTransaction: string;
                    transactionReference: string;
                    network?: string | undefined;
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
            } | undefined;
            swapRequest?: {
                /** Swap id. */
                id: string;
                /** Id of the quote this swap is based on. */
                quoteId: string;
                /** Optional user-defined reference for this Swap. */
                reference: string | null;
                /** Id of the Dfns wallet spending the sourceAsset. */
                walletId: string;
                /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. */
                targetWalletId: string;
                /** Swap status. */
                status: "PendingPolicyApproval" | "InProgress" | "Completed" | "Failed" | "Rejected";
                /** Swap provider. */
                provider: "UniswapX" | "UniswapClassic" | "CircleCctp";
                /** Id of the fee sponsor paying network fees for this swap, if any. */
                feeSponsorId?: string | undefined;
                /** The source asset for this swap transaction. */
                quotedSourceAsset: ({
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                }) & {
                    metadata: {
                        network: string;
                        name?: string | undefined;
                        symbol?: string | undefined;
                        decimals: number;
                        tid?: string | undefined;
                    };
                };
                /** The target asset for this swap transaction. */
                quotedTargetAsset: ({
                    kind: "Native";
                    amount: string;
                } | {
                    kind: "Erc20";
                    contract: string;
                    amount: string;
                } | {
                    kind: "Spl";
                    mint: string;
                    amount: string;
                } | {
                    kind: "Sep41";
                    issuer: string;
                    assetCode: string;
                    amount: string;
                }) & {
                    metadata: {
                        network: string;
                        name?: string | undefined;
                        symbol?: string | undefined;
                        decimals: number;
                        tid?: string | undefined;
                    };
                };
                /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you are willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
                slippageBps: number;
                /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the swap was initiated. */
                dateCreated: string;
                /** The full request used for initiating this swap. */
                requestBody: ({
                    provider: "UniswapClassic";
                    /** Quote to use for this swap. */
                    quoteId: string;
                    /** An optional reference for this Swap. */
                    reference?: string | undefined;
                    /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                    walletId: string;
                    /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                    targetWalletId?: string | undefined;
                    /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                    sourceAsset: {
                        kind: "Native";
                        amount: string;
                    } | {
                        kind: "Erc20";
                        contract: string;
                        amount: string;
                    } | {
                        kind: "Spl";
                        mint: string;
                        amount: string;
                    } | {
                        kind: "Sep41";
                        issuer: string;
                        assetCode: string;
                        amount: string;
                    };
                    /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                    targetAsset: {
                        kind: "Native";
                        amount: string;
                    } | {
                        kind: "Erc20";
                        contract: string;
                        amount: string;
                    } | {
                        kind: "Spl";
                        mint: string;
                        amount: string;
                    } | {
                        kind: "Sep41";
                        issuer: string;
                        assetCode: string;
                        amount: string;
                    };
                    /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                    feeSponsorId?: string | undefined;
                    /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you're willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
                    slippageBps: number;
                } | {
                    provider: "UniswapX";
                    /** Quote to use for this swap. */
                    quoteId: string;
                    /** An optional reference for this Swap. */
                    reference?: string | undefined;
                    /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                    walletId: string;
                    /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                    targetWalletId?: string | undefined;
                    /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                    sourceAsset: {
                        kind: "Native";
                        amount: string;
                    } | {
                        kind: "Erc20";
                        contract: string;
                        amount: string;
                    } | {
                        kind: "Spl";
                        mint: string;
                        amount: string;
                    } | {
                        kind: "Sep41";
                        issuer: string;
                        assetCode: string;
                        amount: string;
                    };
                    /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                    targetAsset: {
                        kind: "Native";
                        amount: string;
                    } | {
                        kind: "Erc20";
                        contract: string;
                        amount: string;
                    } | {
                        kind: "Spl";
                        mint: string;
                        amount: string;
                    } | {
                        kind: "Sep41";
                        issuer: string;
                        assetCode: string;
                        amount: string;
                    };
                    /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                    feeSponsorId?: string | undefined;
                    /** The slippage tolerance for this trade in [basis point](https://en.wikipedia.org/wiki/Basis_point) (BPS). Slippage tolerance defines the maximum price difference you're willing to accept during a trade from the estimated quote, ensuring you still receive at least a minimum number of tokens if the price shifts. One basis point equals one-hundredth of a percentage point, or 0.01%. */
                    slippageBps: number;
                } | {
                    provider: "CircleCctp";
                    /** Quote to use for this swap. */
                    quoteId: string;
                    /** An optional reference for this Swap. */
                    reference?: string | undefined;
                    /** Id of the Dfns wallet spending the sourceAsset. Used for attesting that the swap is being created with the same parameters as the quote. */
                    walletId: string;
                    /** Id of the Dfns wallet receiving the target asset. Currently this value must be the same as the `walletId`. Used for attesting that the swap is being created with the same parameters as the quote. */
                    targetWalletId?: string | undefined;
                    /** The source asset that will be spent on the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                    sourceAsset: {
                        kind: "Native";
                        amount: string;
                    } | {
                        kind: "Erc20";
                        contract: string;
                        amount: string;
                    } | {
                        kind: "Spl";
                        mint: string;
                        amount: string;
                    } | {
                        kind: "Sep41";
                        issuer: string;
                        assetCode: string;
                        amount: string;
                    };
                    /** The target asset that will be received with the Swap transaction. Used for attesting that the swap is being created with the same parameters as the quote. */
                    targetAsset: {
                        kind: "Native";
                        amount: string;
                    } | {
                        kind: "Erc20";
                        contract: string;
                        amount: string;
                    } | {
                        kind: "Spl";
                        mint: string;
                        amount: string;
                    } | {
                        kind: "Sep41";
                        issuer: string;
                        assetCode: string;
                        amount: string;
                    };
                    /** Id of the fee sponsor that will pay the network fees for this swap. When set, the swap transactions are broadcast as sponsored user operations. */
                    feeSponsorId?: string | undefined;
                    /** The maximum fee you will accept for this CCTP transfer, in [basis points](https://en.wikipedia.org/wiki/Basis_point) (BPS) of the amount. CCTP is burn-and-mint with no price slippage; this caps the bridge/forwarding fee — which varies with chain congestion and Fast vs Standard speed — so the burn does not revert if the fee rises. One basis point equals 0.01%. */
                    feeToleranceBps: number;
                }) | {};
                /** The user who initiated the request. */
                requester: {
                    /** User id. */
                    userId: string;
                    /** Token id. */
                    tokenId?: string | undefined;
                };
                /** The failure reason, if any. Only present when status is Failed. */
                failureReason?: string | undefined;
                /** Provider-specific intermediate state, only set while `status` is InProgress. Values are opaque strings — clients map them to progress bars, labels or icons as needed. For CCTP one of: `signing-permit`, `approving-source`, `burning-source`, `awaiting-source-finality`, `awaiting-attestation`, `awaiting-forwarder`, `claiming-destination`. Undefined for providers without intermediate sub-states. */
                protocolStatus?: string | undefined;
            } | undefined;
        } | {
            kind: "Wallets:IncomingTransaction";
            blockchainEvent: {
                walletId: string;
                direction: "In" | "Out";
                network: string;
                blockNumber: number;
                txHash: string;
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
            };
        } | {
            kind: "Vaults:ReleaseQuarantine";
            /** Request to release quarantined funds into the available balance. Executed immediately unless a policy requires approval, in which case it stays Pending until the approval resolves. */
            releaseQuarantineRequest: {
                /** Vault release quarantine request id. */
                id: string;
                /** Vault id. */
                vaultId: string;
                /** Vault quarantine id. */
                quarantineId: string;
                network: string;
                transactionHash: string;
                /** KYT screening result recorded for the quarantined deposit, when available. Policies of rule kind `ChainalysisQuarantineScreening` evaluate this stored result when the release is requested. */
                kytResult?: ({
                    provider: "Chainalysis";
                    transferReference: string;
                    /** Grouping key registered with the provider ("userId" in Chainalysis terms). */
                    providerUserId: string;
                    /** Provider-side id of the registered transfer. */
                    externalId: string;
                    /** Alerts raised by the screening. Empty when nothing was flagged. */
                    alerts: {
                        level: "Low" | "Medium" | "High" | "Severe";
                        categoryId: number | null;
                    }[];
                    exposure: {
                        /** Category of the direct counterparty. */
                        direct: {
                            categoryId: number | null;
                            name: string | null;
                        };
                    };
                    /** Highest alert level. Null without alerts. */
                    maxAlertLevel: ("Low" | "Medium" | "High" | "Severe") | null;
                } | {
                    provider: "Elliptic";
                    transferReference: string;
                    /** Grouping key registered with the provider ("userId" in Chainalysis terms). */
                    providerUserId: string;
                    /** Provider-side id of the registered transfer. */
                    externalId: string;
                    /** One alert per fired risk rule, with the rule's category id (an Elliptic UUID). */
                    alerts: {
                        categoryId: string | null;
                    }[];
                    /** Elliptic's native 0-10 risk score, untranslated. Null when the analysis returned no risk data. */
                    riskScore: number | null;
                }) | undefined;
                requester: {
                    userId: string;
                };
                reason?: string | undefined;
                /** Set when the request was rejected (policy block or approval denial). */
                rejectionReason?: string | undefined;
                /** Vault release quarantine request status. */
                status: "Pending" | "Executed" | "Rejected";
                /** Set when the release is pending a policy approval. */
                approvalId?: string | undefined;
                dateCreated: string;
            };
        } | {
            kind: "Vaults:CreateLock";
            /** Request to lock vault funds. Executed immediately unless a policy requires approval, in which case it stays Pending until the approval resolves. */
            lockRequest: {
                /** Vault lock request id. */
                id: string;
                /** Vault id. */
                vaultId: string;
                network: string;
                tid: string;
                amount: string;
                externalId?: string | undefined;
                /** The reason or note the lock is requested with. */
                reason?: string | undefined;
                /** The address the locked funds are sent to on transfer. */
                beneficiary?: string | undefined;
                requester: {
                    userId: string;
                };
                /** Set when the request was rejected (policy block or approval denial). */
                rejectionReason?: string | undefined;
                /** Vault lock request status. */
                status: "Pending" | "Executed" | "Rejected";
                /** Set when the lock creation is pending a policy approval. */
                approvalId?: string | undefined;
                /** Set when the request was executed and the lock created. */
                lockId?: string | undefined;
                dateCreated: string;
            };
        } | {
            kind: "Vaults:ReplaceLock";
            /** Request to change a lock's amount. Executes immediately unless a policy requires approval, in which case the request stays Pending until the approval resolves. On execution the lock is replaced: the existing lock is released and a new lock (newLockId) is created at the new amount. */
            lockReplaceRequest: {
                /** Vault lock replace request id. */
                id: string;
                /** Vault id. */
                vaultId: string;
                /** Vault lock id. */
                lockId: string;
                network: string;
                tid: string;
                /** The total locked amount at the time the update was requested. */
                currentAmount: string;
                /** The requested new total locked amount. */
                newAmount: string;
                /** The reason or note the update is requested with. */
                reason?: string | undefined;
                requester: {
                    userId: string;
                };
                /** Set when the request was rejected (policy block or approval denial). */
                rejectionReason?: string | undefined;
                /** Vault lock request status. */
                status: "Pending" | "Executed" | "Rejected";
                /** Set when the update is pending a policy approval. */
                approvalId?: string | undefined;
                /** Set when the request was executed: the replacement lock created at the new amount. */
                newLockId?: string | undefined;
                dateCreated: string;
            };
        } | {
            kind: "Policies:Modify";
            changeRequest: {
                id: string;
                /** The user who initiated the change request. */
                requester: {
                    userId: string;
                    tokenId?: string | undefined;
                };
                kind: "Policy";
                operationKind: "Update";
                status: "Applied" | "Failed" | "Pending" | "Rejected";
                entityId: string;
                dateCreated: string;
                dateResolved?: string | undefined;
                approvalId?: string | undefined;
                body: {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Registry:Addresses:Modify";
                    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {} | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Permissions:Assign";
                    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {
                        permissionId: {
                            in: string[];
                        };
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Permissions:Modify";
                    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {
                        permissionId: {
                            in: string[];
                        };
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Policies:Modify";
                    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    };
                    /**
                    This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
                    
                    One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
                    
                    The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
                    
                    The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
                    
                    ```json
                    {
                      "action": {
                        "kind": "RequestApproval",
                        "autoRejectTimeout": 60, // minutes
                        "approvalGroups": [
                          {
                            "name": "Admins",
                            "quorum": 2, // only 2 approvers required in that group
                            "approvers": {
                              "userId": {
                                "in": ["us-...1", "us-...2", "us-...3"],
                              }
                            }
                          }
                        ],
                    
                      }
                    }
                    ```
                    
                    **Don't lock yourself up**
                    
                    By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
                    
                    *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
                    
                    *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
                         */
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    };
                    filters?: {
                        policyId: {
                            in: string[];
                        };
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Registry:ContractSchemas:Modify";
                    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {} | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Wallets:Sign";
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    } | {
                        kind: "TransactionRecipientWhitelist";
                        configuration: {
                            /** Whitelisted recipient addresses */
                            addresses: string[];
                        };
                    } | {
                        kind: "PsbtSighashWhitelist";
                        configuration: {
                            /** Whitelisted sighash types */
                            sighashTypes: (0 | 1 | 3 | 129 | 131)[];
                        };
                    } | {
                        kind: "TransactionAmountLimit";
                        configuration: {
                            /** Amount limit in `currency` */
                            limit: number;
                            /** Fiat currency, currently only `USD` */
                            currency: "USD";
                        };
                    } | {
                        kind: "TransactionAmountLimitNominal";
                        configuration: {
                            /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
                            assets: {
                                /** The network the asset lives on. */
                                network: string;
                                /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                                tid: string;
                                /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                                limit: string;
                            }[];
                        };
                    } | {
                        kind: "TransactionAmountVelocity";
                        configuration: {
                            /** Amount limit in `currency` */
                            limit: number;
                            /** Currency for the amount limit above */
                            currency: "USD";
                            /** Time period in minutes. Minimum 1, Maximum 43,200. */
                            timeframe: number;
                        };
                    } | {
                        kind: "TransactionCountVelocity";
                        configuration: {
                            /** Count limit */
                            limit: number;
                            /** Time period in minutes. Minimum 1, Maximum 43,200. */
                            timeframe: number;
                        };
                    } | {
                        kind: "ChainalysisTransactionPrescreening";
                        configuration: {
                            alerts: {
                                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                                categoryIds: number[];
                            };
                            exposures: {
                                direct: {
                                    categoryIds: number[];
                                };
                            };
                            addresses: {
                                categoryIds: number[];
                            };
                            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                            
                            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                              
                            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                            userIdTemplate?: string | undefined;
                            fallbackBehaviours: {
                                skipUnscreenableTransaction: boolean;
                                skipUnsupportedNetwork: boolean;
                                skipUnsupportedAsset: boolean;
                                skipChainalysisFailure: boolean;
                            };
                        };
                    } | {
                        kind: "EllipticTransactionPrescreening";
                        configuration: {
                            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                            riskScoreThreshold: number;
                            triggeredRules: {
                                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                                ruleIds: string[];
                                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                                categories: string[];
                            };
                            fallbackBehaviours: {
                                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                                skipUnscreenableTransaction: boolean;
                                /** skip requests on a network not supported yet in our Elliptic integration */
                                skipUnsupportedNetwork: boolean;
                                /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                                skipEllipticFailure: boolean;
                            };
                        };
                    } | {
                        kind: "GlobalLedgerTransactionPrescreening";
                        configuration: {
                            /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
                            riskScoreThreshold: number;
                            fallbackBehaviours: {
                                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                                skipUnscreenableTransaction: boolean;
                                /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                                skipUnsupportedNetwork: boolean;
                                /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                                skipUnsupportedAsset: boolean;
                                /** skips any errors from GlobalLedger API request */
                                skipGlobalLedgerFailure: boolean;
                            };
                        };
                    } | {
                        kind: "TravelRuleTransactionPrescreening";
                        configuration: {
                            vendor: "Notabene";
                            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                            autoTriggerTimeoutSeconds?: number;
                            /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
                            autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
                        } | {
                            vendor: "Sumsub";
                            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                            autoTriggerTimeoutSeconds?: number;
                        };
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    } | {
                        kind: "NoAction";
                    };
                    filters?: {
                        walletId?: {
                            in: string[];
                        } | undefined;
                        walletTags?: {
                            hasAny?: string[] | undefined;
                            hasAll?: string[] | undefined;
                            hasNone?: string[] | undefined;
                        } | undefined;
                        keyId?: {
                            in: string[];
                        } | undefined;
                        keyStoreId?: {
                            in: string[];
                        } | undefined;
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Wallets:IncomingTransaction";
                    rule: {
                        kind: "ChainalysisTransactionScreening";
                        configuration: {
                            alerts: {
                                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                                categoryIds: number[];
                            };
                            exposures: {
                                direct: {
                                    categoryIds: number[];
                                };
                            };
                            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                            
                            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                              
                            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                            userIdTemplate?: string | undefined;
                            fallbackBehaviours: {
                                skipUnscreenableTransaction: boolean;
                                skipUnsupportedNetwork: boolean;
                                skipUnsupportedAsset: boolean;
                                skipChainalysisFailure: boolean;
                            };
                        };
                    } | {
                        kind: "EllipticTransactionScreening";
                        configuration: {
                            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                            riskScoreThreshold: number;
                            triggeredRules: {
                                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                                ruleIds: string[];
                                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                                categories: string[];
                            };
                        };
                    };
                    action: {
                        kind: "NoAction";
                    };
                    filters?: {
                        walletId?: {
                            in: string[];
                        } | undefined;
                        walletTags?: {
                            hasAny?: string[] | undefined;
                            hasAll?: string[] | undefined;
                            hasNone?: string[] | undefined;
                        } | undefined;
                        keyId?: {
                            in: string[];
                        } | undefined;
                        keyStoreId?: {
                            in: string[];
                        } | undefined;
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Vaults:ReleaseQuarantine";
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    } | {
                        kind: "ChainalysisQuarantineScreening";
                        configuration: {
                            alerts: {
                                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                                categoryIds: number[];
                            };
                            exposures: {
                                direct: {
                                    categoryIds: number[];
                                };
                            };
                        };
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {
                        vaultId?: {
                            in: string[];
                        } | undefined;
                        vaultTags?: {
                            hasAny?: string[] | undefined;
                            hasAll?: string[] | undefined;
                        } | undefined;
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Vaults:CreateLock";
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {
                        vaultId?: {
                            in: string[];
                        } | undefined;
                        vaultTags?: {
                            hasAny?: string[] | undefined;
                            hasAll?: string[] | undefined;
                        } | undefined;
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "Vaults:ReplaceLock";
                    rule: {
                        kind: "AlwaysTrigger";
                        configuration?: {} | undefined;
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {
                        vaultId?: {
                            in: string[];
                        } | undefined;
                        vaultTags?: {
                            hasAny?: string[] | undefined;
                            hasAll?: string[] | undefined;
                        } | undefined;
                    } | undefined;
                } | {
                    id: string;
                    name: string;
                    status: "Active" | "Archived";
                    dateCreated?: string | undefined;
                    dateUpdated?: string | undefined;
                    activityKind: "UserAction";
                    rule: {
                        kind: "UserAction";
                        configuration: {
                            /** The user actions this rule applies to. The rule triggers on any of them. */
                            userActionKinds: string[];
                        };
                    };
                    action: {
                        kind: "RequestApproval";
                        approvalGroups: {
                            name?: string | undefined;
                            quorum: number;
                            approvers: {
                                /** Users and service accounts who may approve. */
                                userId?: {
                                    in: string[];
                                } | undefined;
                                /** User groups whose members may approve. */
                                userGroupId?: {
                                    in: string[];
                                } | undefined;
                            };
                            /** Whether the initiator of the activity can participate in the approval. */
                            initiatorCanApprove?: boolean | undefined;
                            /** Whether service accounts can participate in the approval for this group. */
                            serviceAccountsCanApprove?: boolean | undefined;
                        }[];
                        autoRejectTimeout?: (number | undefined) | null;
                    } | {
                        kind: "Block";
                    };
                    filters?: {} | undefined;
                };
            };
        } | {
            kind: "Permissions:Modify";
            changeRequest: {
                /** ID of the change request. */
                id: string;
                /** The user who initiated the change request. */
                requester: {
                    userId: string;
                    tokenId?: string | undefined;
                };
                /** Current status of the change request. */
                status: "Applied" | "Failed" | "Pending" | "Rejected";
                /** ID of the entity being changed. */
                entityId: string;
                /** User action of the change request. */
                userActionId?: string | undefined;
                /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was created. */
                dateCreated: string;
                /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was resolved. */
                dateResolved?: string | undefined;
                approvalId?: string | undefined;
                kind: "Permission";
                operationKind: "Update";
                body: {
                    /** ID of the permission (also referred to as "role" in the dashboard). */
                    id: string;
                    /** Human-readable name of the permission (role). */
                    name: string;
                    /** Current status of the permission. */
                    status: "Active";
                    /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
                    operations: string[];
                    /** Whether this permission is system-managed and cannot be modified. */
                    isImmutable: boolean;
                    /** Whether this permission has been archived (soft-deleted). */
                    isArchived: boolean;
                };
            };
        } | {
            kind: "Permissions:Assign";
            changeRequest: {
                /** ID of the change request. */
                id: string;
                /** The user who initiated the change request. */
                requester: {
                    userId: string;
                    tokenId?: string | undefined;
                };
                /** Current status of the change request. */
                status: "Applied" | "Failed" | "Pending" | "Rejected";
                /** ID of the entity being changed. */
                entityId: string;
                /** User action of the change request. */
                userActionId?: string | undefined;
                /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was created. */
                dateCreated: string;
                /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the change request was resolved. */
                dateResolved?: string | undefined;
                approvalId?: string | undefined;
                kind: "Assignment";
                operationKind: "Create" | "Delete";
                body: {
                    /** ID of the permission assignment. */
                    id: string;
                    /** ID of the permission (also referred to as "role" in the dashboard). */
                    permissionId: string;
                    /** ID of the identity the permission is assigned to. Can be a user ID, a service account ID, a personal access token (PAT) ID, or a user group ID. */
                    identityId: string;
                    /** Whether this assignment is system-managed and cannot be modified. */
                    isImmutable: boolean;
                };
            };
        } | {
            kind: "Registry:Addresses:Modify";
            changeRequest: {
                id: string;
                kind: "Alias";
                body: {
                    entityId: string;
                    alias: string;
                    operationKind: "Create";
                    description?: string | undefined;
                    values: {
                        add: {
                            network: string;
                            memo?: string | undefined;
                            value: string;
                        }[];
                    };
                } | {
                    entityId: string;
                    alias: string;
                    operationKind: "Update";
                    description?: ((string | undefined) | null) | undefined;
                    values: {
                        add: {
                            network: string;
                            memo?: string | undefined;
                            value: string;
                        }[];
                        remove: {
                            network: string;
                            memo?: string | undefined;
                            value: string;
                        }[];
                    };
                } | {
                    entityId: string;
                    alias: string;
                    operationKind: "Delete";
                };
            };
        } | {
            kind: "Registry:ContractSchemas:Modify";
            changeRequest: {
                id: string;
                kind: "SmartContract";
                operationKind: "Create" | "Delete";
                body: {
                    id: string;
                    name: string;
                    description?: string | undefined;
                    network: string;
                    address: string;
                    schema?: any | undefined;
                };
            };
        } | {
            kind: "UserAction";
            userAction: {
                id: string;
                kind: string;
                action: {
                    host: string;
                    method: string;
                    path: string;
                    params?: {
                        [x: string]: string;
                    } | undefined;
                    body?: unknown | undefined;
                };
            };
        };
        status: "Pending" | "Approved" | "Denied" | "Expired";
        expirationDate?: string | undefined;
        dateCreated?: string | undefined;
        dateUpdated: string;
        dateResolved?: string | undefined;
        policyEvaluations: {
            policyId: string;
            triggered: boolean;
            reason: string;
            context?: any | undefined;
        }[];
        decisions: {
            userId: string;
            date: string;
            reason: string | null;
            value: "Approved" | "Denied";
        }[];
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListApprovalsRequest = { query?: ListApprovalsQuery }

export type ListPoliciesQuery = {
    limit?: string | undefined;
    paginationToken?: string | undefined;
    status?: ("Active" | "Archived") | undefined;
};

export type ListPoliciesResponse = {
    items: (({
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Registry:Addresses:Modify";
        /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {} | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Permissions:Assign";
        /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {
            permissionId: {
                in: string[];
            };
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Permissions:Modify";
        /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {
            permissionId: {
                in: string[];
            };
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Policies:Modify";
        /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        };
        /**
        This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
        
        One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
        
        The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
        
        The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
        
        ```json
        {
          "action": {
            "kind": "RequestApproval",
            "autoRejectTimeout": 60, // minutes
            "approvalGroups": [
              {
                "name": "Admins",
                "quorum": 2, // only 2 approvers required in that group
                "approvers": {
                  "userId": {
                    "in": ["us-...1", "us-...2", "us-...3"],
                  }
                }
              }
            ],
        
          }
        }
        ```
        
        **Don't lock yourself up**
        
        By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
        
        *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
        
        *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
             */
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        };
        filters?: {
            policyId: {
                in: string[];
            };
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Registry:ContractSchemas:Modify";
        /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {} | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Wallets:Sign";
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        } | {
            kind: "TransactionRecipientWhitelist";
            configuration: {
                /** Whitelisted recipient addresses */
                addresses: string[];
            };
        } | {
            kind: "PsbtSighashWhitelist";
            configuration: {
                /** Whitelisted sighash types */
                sighashTypes: (0 | 1 | 3 | 129 | 131)[];
            };
        } | {
            kind: "TransactionAmountLimit";
            configuration: {
                /** Amount limit in `currency` */
                limit: number;
                /** Fiat currency, currently only `USD` */
                currency: "USD";
            };
        } | {
            kind: "TransactionAmountLimitNominal";
            configuration: {
                /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
                assets: {
                    /** The network the asset lives on. */
                    network: string;
                    /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                    tid: string;
                    /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                    limit: string;
                }[];
            };
        } | {
            kind: "TransactionAmountVelocity";
            configuration: {
                /** Amount limit in `currency` */
                limit: number;
                /** Currency for the amount limit above */
                currency: "USD";
                /** Time period in minutes. Minimum 1, Maximum 43,200. */
                timeframe: number;
            };
        } | {
            kind: "TransactionCountVelocity";
            configuration: {
                /** Count limit */
                limit: number;
                /** Time period in minutes. Minimum 1, Maximum 43,200. */
                timeframe: number;
            };
        } | {
            kind: "ChainalysisTransactionPrescreening";
            configuration: {
                alerts: {
                    alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                    categoryIds: number[];
                };
                exposures: {
                    direct: {
                        categoryIds: number[];
                    };
                };
                addresses: {
                    categoryIds: number[];
                };
                /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                
                Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                  
                This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                userIdTemplate?: string | undefined;
                fallbackBehaviours: {
                    skipUnscreenableTransaction: boolean;
                    skipUnsupportedNetwork: boolean;
                    skipUnsupportedAsset: boolean;
                    skipChainalysisFailure: boolean;
                };
            };
        } | {
            kind: "EllipticTransactionPrescreening";
            configuration: {
                /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                riskScoreThreshold: number;
                triggeredRules: {
                    /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                    ruleIds: string[];
                    /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                    categories: string[];
                };
                fallbackBehaviours: {
                    /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                    skipUnscreenableTransaction: boolean;
                    /** skip requests on a network not supported yet in our Elliptic integration */
                    skipUnsupportedNetwork: boolean;
                    /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                    skipEllipticFailure: boolean;
                };
            };
        } | {
            kind: "GlobalLedgerTransactionPrescreening";
            configuration: {
                /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
                riskScoreThreshold: number;
                fallbackBehaviours: {
                    /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                    skipUnscreenableTransaction: boolean;
                    /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                    skipUnsupportedNetwork: boolean;
                    /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                    skipUnsupportedAsset: boolean;
                    /** skips any errors from GlobalLedger API request */
                    skipGlobalLedgerFailure: boolean;
                };
            };
        } | {
            kind: "TravelRuleTransactionPrescreening";
            configuration: {
                vendor: "Notabene";
                /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                autoTriggerTimeoutSeconds?: number;
                /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
                autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
            } | {
                vendor: "Sumsub";
                /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                autoTriggerTimeoutSeconds?: number;
            };
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        } | {
            kind: "NoAction";
        };
        filters?: {
            walletId?: {
                in: string[];
            } | undefined;
            walletTags?: {
                hasAny?: string[] | undefined;
                hasAll?: string[] | undefined;
                hasNone?: string[] | undefined;
            } | undefined;
            keyId?: {
                in: string[];
            } | undefined;
            keyStoreId?: {
                in: string[];
            } | undefined;
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Wallets:IncomingTransaction";
        rule: {
            kind: "ChainalysisTransactionScreening";
            configuration: {
                alerts: {
                    alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                    categoryIds: number[];
                };
                exposures: {
                    direct: {
                        categoryIds: number[];
                    };
                };
                /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                
                Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                  
                This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                userIdTemplate?: string | undefined;
                fallbackBehaviours: {
                    skipUnscreenableTransaction: boolean;
                    skipUnsupportedNetwork: boolean;
                    skipUnsupportedAsset: boolean;
                    skipChainalysisFailure: boolean;
                };
            };
        } | {
            kind: "EllipticTransactionScreening";
            configuration: {
                /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                riskScoreThreshold: number;
                triggeredRules: {
                    /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                    ruleIds: string[];
                    /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                    categories: string[];
                };
            };
        };
        action: {
            kind: "NoAction";
        };
        filters?: {
            walletId?: {
                in: string[];
            } | undefined;
            walletTags?: {
                hasAny?: string[] | undefined;
                hasAll?: string[] | undefined;
                hasNone?: string[] | undefined;
            } | undefined;
            keyId?: {
                in: string[];
            } | undefined;
            keyStoreId?: {
                in: string[];
            } | undefined;
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Vaults:ReleaseQuarantine";
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        } | {
            kind: "ChainalysisQuarantineScreening";
            configuration: {
                alerts: {
                    alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                    categoryIds: number[];
                };
                exposures: {
                    direct: {
                        categoryIds: number[];
                    };
                };
            };
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {
            vaultId?: {
                in: string[];
            } | undefined;
            vaultTags?: {
                hasAny?: string[] | undefined;
                hasAll?: string[] | undefined;
            } | undefined;
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Vaults:CreateLock";
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {
            vaultId?: {
                in: string[];
            } | undefined;
            vaultTags?: {
                hasAny?: string[] | undefined;
                hasAll?: string[] | undefined;
            } | undefined;
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "Vaults:ReplaceLock";
        rule: {
            kind: "AlwaysTrigger";
            configuration?: {} | undefined;
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {
            vaultId?: {
                in: string[];
            } | undefined;
            vaultTags?: {
                hasAny?: string[] | undefined;
                hasAll?: string[] | undefined;
            } | undefined;
        } | undefined;
    } | {
        id: string;
        name: string;
        status: "Active" | "Archived";
        dateCreated?: string | undefined;
        dateUpdated?: string | undefined;
        activityKind: "UserAction";
        rule: {
            kind: "UserAction";
            configuration: {
                /** The user actions this rule applies to. The rule triggers on any of them. */
                userActionKinds: string[];
            };
        };
        action: {
            kind: "RequestApproval";
            approvalGroups: {
                name?: string | undefined;
                quorum: number;
                approvers: {
                    /** Users and service accounts who may approve. */
                    userId?: {
                        in: string[];
                    } | undefined;
                    /** User groups whose members may approve. */
                    userGroupId?: {
                        in: string[];
                    } | undefined;
                };
                /** Whether the initiator of the activity can participate in the approval. */
                initiatorCanApprove?: boolean | undefined;
                /** Whether service accounts can participate in the approval for this group. */
                serviceAccountsCanApprove?: boolean | undefined;
            }[];
            autoRejectTimeout?: (number | undefined) | null;
        } | {
            kind: "Block";
        };
        filters?: {} | undefined;
    }) & {
        pendingChangeRequest?: {
            id: string;
            /** The user who initiated the change request. */
            requester: {
                userId: string;
                tokenId?: string | undefined;
            };
            kind: "Policy";
            operationKind: "Update";
            status: "Applied" | "Failed" | "Pending" | "Rejected";
            entityId: string;
            dateCreated: string;
            dateResolved?: string | undefined;
            approvalId?: string | undefined;
            body: {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Registry:Addresses:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Permissions:Assign";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    permissionId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Permissions:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    permissionId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Policies:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                /**
                This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
                
                One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
                
                The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
                
                The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
                
                ```json
                {
                  "action": {
                    "kind": "RequestApproval",
                    "autoRejectTimeout": 60, // minutes
                    "approvalGroups": [
                      {
                        "name": "Admins",
                        "quorum": 2, // only 2 approvers required in that group
                        "approvers": {
                          "userId": {
                            "in": ["us-...1", "us-...2", "us-...3"],
                          }
                        }
                      }
                    ],
                
                  }
                }
                ```
                
                **Don't lock yourself up**
                
                By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
                
                *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
                
                *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
                     */
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                };
                filters?: {
                    policyId: {
                        in: string[];
                    };
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Registry:ContractSchemas:Modify";
                /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Wallets:Sign";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                } | {
                    kind: "TransactionRecipientWhitelist";
                    configuration: {
                        /** Whitelisted recipient addresses */
                        addresses: string[];
                    };
                } | {
                    kind: "PsbtSighashWhitelist";
                    configuration: {
                        /** Whitelisted sighash types */
                        sighashTypes: (0 | 1 | 3 | 129 | 131)[];
                    };
                } | {
                    kind: "TransactionAmountLimit";
                    configuration: {
                        /** Amount limit in `currency` */
                        limit: number;
                        /** Fiat currency, currently only `USD` */
                        currency: "USD";
                    };
                } | {
                    kind: "TransactionAmountLimitNominal";
                    configuration: {
                        /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
                        assets: {
                            /** The network the asset lives on. */
                            network: string;
                            /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                            tid: string;
                            /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                            limit: string;
                        }[];
                    };
                } | {
                    kind: "TransactionAmountVelocity";
                    configuration: {
                        /** Amount limit in `currency` */
                        limit: number;
                        /** Currency for the amount limit above */
                        currency: "USD";
                        /** Time period in minutes. Minimum 1, Maximum 43,200. */
                        timeframe: number;
                    };
                } | {
                    kind: "TransactionCountVelocity";
                    configuration: {
                        /** Count limit */
                        limit: number;
                        /** Time period in minutes. Minimum 1, Maximum 43,200. */
                        timeframe: number;
                    };
                } | {
                    kind: "ChainalysisTransactionPrescreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                        addresses: {
                            categoryIds: number[];
                        };
                        /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                        
                        Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                          
                        This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                        As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                        userIdTemplate?: string | undefined;
                        fallbackBehaviours: {
                            skipUnscreenableTransaction: boolean;
                            skipUnsupportedNetwork: boolean;
                            skipUnsupportedAsset: boolean;
                            skipChainalysisFailure: boolean;
                        };
                    };
                } | {
                    kind: "EllipticTransactionPrescreening";
                    configuration: {
                        /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                        riskScoreThreshold: number;
                        triggeredRules: {
                            /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            ruleIds: string[];
                            /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            categories: string[];
                        };
                        fallbackBehaviours: {
                            /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                            skipUnscreenableTransaction: boolean;
                            /** skip requests on a network not supported yet in our Elliptic integration */
                            skipUnsupportedNetwork: boolean;
                            /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                            skipEllipticFailure: boolean;
                        };
                    };
                } | {
                    kind: "GlobalLedgerTransactionPrescreening";
                    configuration: {
                        /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
                        riskScoreThreshold: number;
                        fallbackBehaviours: {
                            /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                            skipUnscreenableTransaction: boolean;
                            /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                            skipUnsupportedNetwork: boolean;
                            /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                            skipUnsupportedAsset: boolean;
                            /** skips any errors from GlobalLedger API request */
                            skipGlobalLedgerFailure: boolean;
                        };
                    };
                } | {
                    kind: "TravelRuleTransactionPrescreening";
                    configuration: {
                        vendor: "Notabene";
                        /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                        autoTriggerTimeoutSeconds?: number;
                        /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
                        autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
                    } | {
                        vendor: "Sumsub";
                        /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
                        autoTriggerTimeoutSeconds?: number;
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                } | {
                    kind: "NoAction";
                };
                filters?: {
                    walletId?: {
                        in: string[];
                    } | undefined;
                    walletTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                        hasNone?: string[] | undefined;
                    } | undefined;
                    keyId?: {
                        in: string[];
                    } | undefined;
                    keyStoreId?: {
                        in: string[];
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Wallets:IncomingTransaction";
                rule: {
                    kind: "ChainalysisTransactionScreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                        /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
                        
                        Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
                          
                        This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
                        As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
                        userIdTemplate?: string | undefined;
                        fallbackBehaviours: {
                            skipUnscreenableTransaction: boolean;
                            skipUnsupportedNetwork: boolean;
                            skipUnsupportedAsset: boolean;
                            skipChainalysisFailure: boolean;
                        };
                    };
                } | {
                    kind: "EllipticTransactionScreening";
                    configuration: {
                        /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
                        riskScoreThreshold: number;
                        triggeredRules: {
                            /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            ruleIds: string[];
                            /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                            categories: string[];
                        };
                    };
                };
                action: {
                    kind: "NoAction";
                };
                filters?: {
                    walletId?: {
                        in: string[];
                    } | undefined;
                    walletTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                        hasNone?: string[] | undefined;
                    } | undefined;
                    keyId?: {
                        in: string[];
                    } | undefined;
                    keyStoreId?: {
                        in: string[];
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:ReleaseQuarantine";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                } | {
                    kind: "ChainalysisQuarantineScreening";
                    configuration: {
                        alerts: {
                            alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                            categoryIds: number[];
                        };
                        exposures: {
                            direct: {
                                categoryIds: number[];
                            };
                        };
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:CreateLock";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "Vaults:ReplaceLock";
                rule: {
                    kind: "AlwaysTrigger";
                    configuration?: {} | undefined;
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {
                    vaultId?: {
                        in: string[];
                    } | undefined;
                    vaultTags?: {
                        hasAny?: string[] | undefined;
                        hasAll?: string[] | undefined;
                    } | undefined;
                } | undefined;
            } | {
                id: string;
                name: string;
                status: "Active" | "Archived";
                dateCreated?: string | undefined;
                dateUpdated?: string | undefined;
                activityKind: "UserAction";
                rule: {
                    kind: "UserAction";
                    configuration: {
                        /** The user actions this rule applies to. The rule triggers on any of them. */
                        userActionKinds: string[];
                    };
                };
                action: {
                    kind: "RequestApproval";
                    approvalGroups: {
                        name?: string | undefined;
                        quorum: number;
                        approvers: {
                            /** Users and service accounts who may approve. */
                            userId?: {
                                in: string[];
                            } | undefined;
                            /** User groups whose members may approve. */
                            userGroupId?: {
                                in: string[];
                            } | undefined;
                        };
                        /** Whether the initiator of the activity can participate in the approval. */
                        initiatorCanApprove?: boolean | undefined;
                        /** Whether service accounts can participate in the approval for this group. */
                        serviceAccountsCanApprove?: boolean | undefined;
                    }[];
                    autoRejectTimeout?: (number | undefined) | null;
                } | {
                    kind: "Block";
                };
                filters?: {} | undefined;
            };
        } | undefined;
    })[];
    nextPageToken?: string | undefined;
};

export type ListPoliciesRequest = { query?: ListPoliciesQuery }

export type LookupSumsubTravelRuleVaspBody = {
    /** The network the address lives on, e.g. `Ethereum`. */
    network: string;
    /** The counterparty (beneficiary) wallet address to attribute. */
    walletAddress: string;
};

export type LookupSumsubTravelRuleVaspResponse = {
    /** Sumsub could not attribute the address to a VASP. */
    found: false;
} | {
    /** A VASP controls the address. */
    found: true;
    /** Sumsub id of the VASP. Pass it as `travelRule.beneficiaryVaspId` on the transfer. */
    vaspId: string;
    /** Name of the VASP as registered in the Sumsub VASP directory. */
    name?: string | undefined;
    /** Official website of the VASP. */
    url?: string | undefined;
    /** Business types of the VASP, as reported by Sumsub. */
    types: string[];
    /** Risk indicators attached to the VASP, as reported by Sumsub. Empty when none. */
    riskTags: string[];
    /** Which Sumsub data source attributed the address. */
    source?: string | undefined;
};

export type LookupSumsubTravelRuleVaspRequest = { body: LookupSumsubTravelRuleVaspBody }

export type UpdatePolicyBody = {
    name: string;
    activityKind: "Registry:Addresses:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    name: string;
    activityKind: "Permissions:Assign";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    name: string;
    activityKind: "Permissions:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    name: string;
    activityKind: "Policies:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    /**
    This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
    
    One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
    
    The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
    
    The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
    
    ```json
    {
      "action": {
        "kind": "RequestApproval",
        "autoRejectTimeout": 60, // minutes
        "approvalGroups": [
          {
            "name": "Admins",
            "quorum": 2, // only 2 approvers required in that group
            "approvers": {
              "userId": {
                "in": ["us-...1", "us-...2", "us-...3"],
              }
            }
          }
        ],
    
      }
    }
    ```
    
    **Don't lock yourself up**
    
    By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
    
    *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
    
    *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
         */
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    };
    filters?: {
        policyId: {
            in: string[];
        };
    } | undefined;
} | {
    name: string;
    activityKind: "Registry:ContractSchemas:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    name: string;
    activityKind: "Wallets:Sign";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "TransactionRecipientWhitelist";
        configuration: {
            /** Whitelisted recipient addresses */
            addresses: string[];
        };
    } | {
        kind: "PsbtSighashWhitelist";
        configuration: {
            /** Whitelisted sighash types */
            sighashTypes: (0 | 1 | 3 | 129 | 131)[];
        };
    } | {
        kind: "TransactionAmountLimit";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Fiat currency, currently only `USD` */
            currency: "USD";
        };
    } | {
        kind: "TransactionAmountLimitNominal";
        configuration: {
            /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
            assets: {
                /** The network the asset lives on. */
                network: string;
                /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                tid: string;
                /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                limit: string;
            }[];
        };
    } | {
        kind: "TransactionAmountVelocity";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Currency for the amount limit above */
            currency: "USD";
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "TransactionCountVelocity";
        configuration: {
            /** Count limit */
            limit: number;
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "ChainalysisTransactionPrescreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            addresses: {
                categoryIds: number[];
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip requests on a network not supported yet in our Elliptic integration */
                skipUnsupportedNetwork: boolean;
                /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                skipEllipticFailure: boolean;
            };
        };
    } | {
        kind: "GlobalLedgerTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
            riskScoreThreshold: number;
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                skipUnsupportedNetwork: boolean;
                /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                skipUnsupportedAsset: boolean;
                /** skips any errors from GlobalLedger API request */
                skipGlobalLedgerFailure: boolean;
            };
        };
    } | {
        kind: "TravelRuleTransactionPrescreening";
        configuration: {
            vendor: "Notabene";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
            /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
            autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
        } | {
            vendor: "Sumsub";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    } | {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Wallets:IncomingTransaction";
    rule: {
        kind: "ChainalysisTransactionScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionScreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
        };
    };
    action: {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Vaults:ReleaseQuarantine";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "ChainalysisQuarantineScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Vaults:CreateLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "Vaults:ReplaceLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    name: string;
    activityKind: "UserAction";
    rule: {
        kind: "UserAction";
        configuration: {
            /** The user actions this rule applies to. The rule triggers on any of them. */
            userActionKinds: ("TagWallet" | "UntagWallet" | "CreateVerifiedAsset" | "DeleteVerifiedAsset" | "CreateToken" | "RegisterTokenIdentity" | "MintToken" | "BurnToken" | "PauseToken" | "UnpauseToken" | "FreezeTokenAccount" | "ForceTransferToken" | "AddTokenAgent" | "RemoveTokenAgent" | "PayTokenDividend" | "CreateTokenOrder" | "CreateTokenNav" | "SettleTokenOrder" | "CancelTokenOrder" | "CreateCustodianTransfer" | "AddUserGroupMembers" | "RemoveUserGroupMembers" | "UpdateUserGroup" | "DeleteUserGroup" | "CreatePermission" | "UpdatePermission" | "DeletePermission" | "AssignPermission" | "RevokePermission" | "CreatePolicy" | "UpdatePolicy" | "DeletePolicy")[];
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
};

export type UpdatePolicyParams = {
    policyId: string;
};

export type UpdatePolicyResponse = {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:Addresses:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Assign";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Permissions:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        permissionId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Policies:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    /**
    This action means that activity will first require an Approval process to be completed before it can  be executed (or be aborted if someone rejects it during the approval process).
    
    One or several groups of approvers need to be specified. These groups define who is allowed to approve / reject an activity.
    
    The activity will only be executed if all approver groups reach their "quorum" of approvals. Otherwise, if any one user within any approver group rejects, then the activity is aborted and the call is not executed.
    
    The example below shows a `RequestApproval` action, configured with one approval group requiring 2 approvals amongst three specific users.
    
    ```json
    {
      "action": {
        "kind": "RequestApproval",
        "autoRejectTimeout": 60, // minutes
        "approvalGroups": [
          {
            "name": "Admins",
            "quorum": 2, // only 2 approvers required in that group
            "approvers": {
              "userId": {
                "in": ["us-...1", "us-...2", "us-...3"],
              }
            }
          }
        ],
    
      }
    }
    ```
    
    **Don't lock yourself up**
    
    By default, users cannot approve an activity they initiated themselves, even if they are in an approval group. To allow this, you must set `initiatorCanApprove: true`.
    
    *Example 1:* For any wallet transfer, a policy is setup to require approval from **1 specific admin user** (eg. the CEO). `initiatorCanApprove` was not set to `true`. If the CEO himself initiates a transfer, no-one can approve his transfer and it's stuck.
    
    *Example 2:* Company has only 3 users. A policy is setup to require approval from **any 3 users** (`quorum: 3`) for any modification of a policy. `initiatorCanApprove` was not set to `true`. In this case, they are locked, and the policy cannot be modified: whoever requests a modification cannot approve, and the policy is therefore always missing one approver. To unlock, they would need to invite a new user and give him the rights to approve as well.
         */
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    };
    filters?: {
        policyId: {
            in: string[];
        };
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Registry:ContractSchemas:Modify";
    /** This rule will always be triggered, meaning that if this rule is defined on a policy, the policy will always trigger the policy action, regardless of the activity details. */
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:Sign";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "TransactionRecipientWhitelist";
        configuration: {
            /** Whitelisted recipient addresses */
            addresses: string[];
        };
    } | {
        kind: "PsbtSighashWhitelist";
        configuration: {
            /** Whitelisted sighash types */
            sighashTypes: (0 | 1 | 3 | 129 | 131)[];
        };
    } | {
        kind: "TransactionAmountLimit";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Fiat currency, currently only `USD` */
            currency: "USD";
        };
    } | {
        kind: "TransactionAmountLimitNominal";
        configuration: {
            /** The assets this rule applies to, each with its own limit. A transfer of an asset that is not listed does not trigger the rule. The limit applies to each matching transfer individually; nothing is accumulated across transfers. */
            assets: {
                /** The network the asset lives on. */
                network: string;
                /** The Dfns token identifier of the asset, for example `native:eth` or `erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48`. Must be canonical: token contract addresses on hex based networks are lower cased. */
                tid: string;
                /** Amount limit in the minimum denomination of the asset, as an integer string, matching how a transfer expresses its amount. For an 18 decimal token `"5000000000000000000"` is 5 whole tokens. */
                limit: string;
            }[];
        };
    } | {
        kind: "TransactionAmountVelocity";
        configuration: {
            /** Amount limit in `currency` */
            limit: number;
            /** Currency for the amount limit above */
            currency: "USD";
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "TransactionCountVelocity";
        configuration: {
            /** Count limit */
            limit: number;
            /** Time period in minutes. Minimum 1, Maximum 43,200. */
            timeframe: number;
        };
    } | {
        kind: "ChainalysisTransactionPrescreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            addresses: {
                categoryIds: number[];
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip requests on a network not supported yet in our Elliptic integration */
                skipUnsupportedNetwork: boolean;
                /** skip any failure of the Elliptic analysis (timeout, rate limiting, any error) */
                skipEllipticFailure: boolean;
            };
        };
    } | {
        kind: "GlobalLedgerTransactionPrescreening";
        configuration: {
            /** Risk score threshold (0-100). Policy triggers if address/transaction risk score >= threshold */
            riskScoreThreshold: number;
            fallbackBehaviours: {
                /** skip all wallet requests that cannot be screened (eg. raw signatures) */
                skipUnscreenableTransaction: boolean;
                /** skip transfer requests to a network not supported yet in our GlobalLedger integration */
                skipUnsupportedNetwork: boolean;
                /** skip transfer requests of an asset not supported by our GlobalLedger integration */
                skipUnsupportedAsset: boolean;
                /** skips any errors from GlobalLedger API request */
                skipGlobalLedgerFailure: boolean;
            };
        };
    } | {
        kind: "TravelRuleTransactionPrescreening";
        configuration: {
            vendor: "Notabene";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
            /** Seconds after delivery before a still-pending evaluation clears. Maximum 2592000 (30 days). */
            autoClearAfterDeliveredTimeoutSeconds?: number | undefined;
        } | {
            vendor: "Sumsub";
            /** Seconds to wait for the vendor's verdict before the policy action applies. Maximum 2592000 (30 days). Defaults to 86400 (24 hours). */
            autoTriggerTimeoutSeconds?: number;
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    } | {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Wallets:IncomingTransaction";
    rule: {
        kind: "ChainalysisTransactionScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
            /** **Deprecated** — set `userIdTemplate` on the Chainalysis integration setting instead; when set there, the integration-level template takes precedence over this one.
            
            Value sent to Chainalysis as the "user ID". Used by Chainalysis for grouping transaction screenings.
              
            This template can include variables, included in brackets. The following variables are currently supported:  `{wallet.id}` and `{wallet.externalId}`.
            As an example, if you set `userIdTemplate: "dfns:{wallet.id}_{wallet.externalId}"`, when your wallet receives a transaction that gets screened by a Chainalysis policy, the "user ID" sent to Chainalysis will be `dfns:wa-xxx_yyy` (`wa-xxx` being the wallet ID, and `yyy` being the wallet external ID). */
            userIdTemplate?: string | undefined;
            fallbackBehaviours: {
                skipUnscreenableTransaction: boolean;
                skipUnsupportedNetwork: boolean;
                skipUnsupportedAsset: boolean;
                skipChainalysisFailure: boolean;
            };
        };
    } | {
        kind: "EllipticTransactionScreening";
        configuration: {
            /** Risk score threshold (0-10, decimals allowed). The policy triggers if the Elliptic risk score is at or above the threshold. */
            riskScoreThreshold: number;
            triggeredRules: {
                /** IDs of risk rules from your Elliptic risk model. If any of these rules matched the analysis, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                ruleIds: string[];
                /** Elliptic category names (eg. "Dark Market"), matched case-insensitively. If a matched risk rule involves any of these categories, the policy triggers regardless of the risk score. Leave empty to trigger on the risk score threshold only. */
                categories: string[];
            };
        };
    };
    action: {
        kind: "NoAction";
    };
    filters?: {
        walletId?: {
            in: string[];
        } | undefined;
        walletTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
            hasNone?: string[] | undefined;
        } | undefined;
        keyId?: {
            in: string[];
        } | undefined;
        keyStoreId?: {
            in: string[];
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReleaseQuarantine";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    } | {
        kind: "ChainalysisQuarantineScreening";
        configuration: {
            alerts: {
                alertLevel: "LOW" | "MEDIUM" | "HIGH" | "SEVERE";
                categoryIds: number[];
            };
            exposures: {
                direct: {
                    categoryIds: number[];
                };
            };
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:CreateLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "Vaults:ReplaceLock";
    rule: {
        kind: "AlwaysTrigger";
        configuration?: {} | undefined;
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {
        vaultId?: {
            in: string[];
        } | undefined;
        vaultTags?: {
            hasAny?: string[] | undefined;
            hasAll?: string[] | undefined;
        } | undefined;
    } | undefined;
} | {
    id: string;
    name: string;
    status: "Active" | "Archived";
    dateCreated?: string | undefined;
    dateUpdated?: string | undefined;
    activityKind: "UserAction";
    rule: {
        kind: "UserAction";
        configuration: {
            /** The user actions this rule applies to. The rule triggers on any of them. */
            userActionKinds: string[];
        };
    };
    action: {
        kind: "RequestApproval";
        approvalGroups: {
            name?: string | undefined;
            quorum: number;
            approvers: {
                /** Users and service accounts who may approve. */
                userId?: {
                    in: string[];
                } | undefined;
                /** User groups whose members may approve. */
                userGroupId?: {
                    in: string[];
                } | undefined;
            };
            /** Whether the initiator of the activity can participate in the approval. */
            initiatorCanApprove?: boolean | undefined;
            /** Whether service accounts can participate in the approval for this group. */
            serviceAccountsCanApprove?: boolean | undefined;
        }[];
        autoRejectTimeout?: (number | undefined) | null;
    } | {
        kind: "Block";
    };
    filters?: {} | undefined;
};

export type UpdatePolicyRequest = UpdatePolicyParams & { body: UpdatePolicyBody }

