export type CreateVaultBody = {
    name?: string | undefined;
    tags?: string[];
    externalId?: string | undefined;
};

export type CreateVaultResponse = {
    /** Vault id. */
    id: string;
    orgId: string;
    name?: string | undefined;
    tags: string[];
    externalId?: string | undefined;
    dateCreated: string;
    dateUpdated: string;
    /** The vault's addresses. */
    addresses?: {
        walletId: string;
        network: string;
        address: string;
    }[] | undefined;
};

export type CreateVaultRequest = { body: CreateVaultBody }

export type CreateVaultAddressBody = {
    network: "ArbitrumOne" | "ArbitrumSepolia" | "Arc" | "ArcTestnet" | "Areum" | "AvalancheC" | "AvalancheCFuji" | "Adi" | "AdiTestnet" | "AdiTestnetAb" | "Base" | "BaseSepolia" | "Berachain" | "BerachainBepolia" | "Besu" | "Besu2" | "Besu3" | "Besu4" | "Besu5" | "Besu6" | "BesuTestnet" | "BesuTestnet2" | "BesuTestnet3" | "BesuTestnet4" | "BesuTestnet5" | "Bitcoin" | "BitcoinSignet" | "BitcoinTestnet4" | "Bob" | "BobSepolia" | "Bsc" | "BscTestnet" | "Celo" | "CeloSepolia" | "Codex" | "CodexSepolia" | "Ethereum" | "EthereumClassic" | "EthereumClassicMordor" | "EthereumSepolia" | "EthereumHoodi" | "FlareC" | "FlareCCoston2" | "FlowEvm" | "FlowEvmTestnet" | "HyperEvm" | "HyperEvmTestnet" | "Ink" | "InkSepolia" | "Monad" | "MonadTestnet" | "Optimism" | "OptimismSepolia" | "Plasma" | "PlasmaTestnet" | "Plume" | "PlumeSepolia" | "Polygon" | "PolygonAmoy" | "Race" | "RaceSepolia" | "Rayls" | "RaylsTestnet" | "Robinhood" | "RobinhoodSepolia" | "SeiAtlantic2" | "SeiPacific1" | "Solana" | "SolanaDevnet" | "Sonic" | "SonicTestnet" | "Tempo" | "TempoModerato" | "Tsc" | "TscTestnet1" | "Xdc" | "XdcApothem" | "XLayer" | "XLayerSepolia";
};

export type CreateVaultAddressParams = {
    /** Vault id. */
    vaultId: string;
};

export type CreateVaultAddressResponse = {
    walletId: string;
    network: string;
    address: string;
};

export type CreateVaultAddressRequest = CreateVaultAddressParams & { body: CreateVaultAddressBody }

export type CreateVaultLockBody = {
    /** The EVM network the locked asset is on. */
    network: string;
    /** The token identifier of the asset to lock (e.g. `native:eth` or `erc20:0x...`). */
    tid: string;
    /** The amount to lock, in minimum denomination. */
    amount: string;
    /** A unique id from your system. Unique per vault among live locks: a replacement lock inherits it, and it cannot be reused by a new lock, even after the lock is deleted. */
    externalId?: string | undefined;
    /** An optional reason or note for the lock. */
    reason?: string | undefined;
    /** The address on `network` the locked funds are sent to when the owner transfers the lock. Immutable once set; a lock without a beneficiary can only be released. */
    beneficiary?: string | undefined;
};

export type CreateVaultLockParams = {
    /** Vault id. */
    vaultId: string;
};

export type CreateVaultLockResponse = {
    /** Vault lock id. */
    id: string;
    vaultId: string;
    network: string;
    tid: string;
    amount: string;
    /** The user that created the lock. Only this user can update or delete it. */
    owner: string;
    externalId?: string | undefined;
    /** The reason or note the lock was created with. */
    reason?: string | undefined;
    /** The address the locked funds are sent to on transfer. Set at creation and inherited on update. */
    beneficiary?: string | undefined;
    /** Set when the owner transferred the lock: the outgoing transfer sending `transferAmount` of the locked funds to the beneficiary. The funds stay locked until that transfer is confirmed, which deletes the lock. Cleared if the transfer fails, so the lock can be transferred again. */
    transferId?: string | undefined;
    /** Set with `transferId`: the amount being sent to the beneficiary, in minimum denomination. The remainder of the locked amount returns to the available balance when the lock is deleted. */
    transferAmount?: string | undefined;
    /** Set when this lock was created by an update: the lock it replaces. */
    replacesLockId?: string | undefined;
    /** Set when this lock was released by an update: the lock that replaced it. */
    replacedByLockId?: string | undefined;
    dateCreated: string;
    dateDeleted?: string | undefined;
};

export type CreateVaultLockRequest = CreateVaultLockParams & { body: CreateVaultLockBody }

export type CreateVaultTransferBody = {
    /** The network the transfer is on. */
    network: "ArbitrumOne" | "ArbitrumSepolia" | "Arc" | "ArcTestnet" | "Areum" | "AvalancheC" | "AvalancheCFuji" | "Adi" | "AdiTestnet" | "AdiTestnetAb" | "Base" | "BaseSepolia" | "Berachain" | "BerachainBepolia" | "Besu" | "Besu2" | "Besu3" | "Besu4" | "Besu5" | "Besu6" | "BesuTestnet" | "BesuTestnet2" | "BesuTestnet3" | "BesuTestnet4" | "BesuTestnet5" | "Bitcoin" | "BitcoinSignet" | "BitcoinTestnet4" | "Bob" | "BobSepolia" | "Bsc" | "BscTestnet" | "Celo" | "CeloSepolia" | "Codex" | "CodexSepolia" | "Ethereum" | "EthereumClassic" | "EthereumClassicMordor" | "EthereumSepolia" | "EthereumHoodi" | "FlareC" | "FlareCCoston2" | "FlowEvm" | "FlowEvmTestnet" | "HyperEvm" | "HyperEvmTestnet" | "Ink" | "InkSepolia" | "Monad" | "MonadTestnet" | "Optimism" | "OptimismSepolia" | "Plasma" | "PlasmaTestnet" | "Plume" | "PlumeSepolia" | "Polygon" | "PolygonAmoy" | "Race" | "RaceSepolia" | "Rayls" | "RaylsTestnet" | "Robinhood" | "RobinhoodSepolia" | "SeiAtlantic2" | "SeiPacific1" | "Solana" | "SolanaDevnet" | "Sonic" | "SonicTestnet" | "Tempo" | "TempoModerato" | "Tsc" | "TscTestnet1" | "Xdc" | "XdcApothem" | "XLayer" | "XLayerSepolia";
    /** The token identifier of the asset to transfer (e.g. `native:eth`, `native:btc`, `native:sol`, or `spl:<mint>`). */
    tid: string;
    /** The destination address. */
    to: string;
    /** The amount to transfer, in minimum denomination. */
    amount: string;
    /** A unique id from your system. */
    externalId?: string | undefined;
};

export type CreateVaultTransferParams = {
    /** Vault id. */
    vaultId: string;
};

export type CreateVaultTransferResponse = {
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

export type CreateVaultTransferRequest = CreateVaultTransferParams & { body: CreateVaultTransferBody }

export type GetVaultParams = {
    /** The vault to retrieve. */
    vaultId: string;
};

export type GetVaultResponse = {
    /** Vault id. */
    id: string;
    orgId: string;
    name?: string | undefined;
    tags: string[];
    externalId?: string | undefined;
    dateCreated: string;
    dateUpdated: string;
    /** The vault's addresses. */
    addresses?: {
        walletId: string;
        network: string;
        address: string;
    }[] | undefined;
};

export type GetVaultRequest = GetVaultParams

export type GetVaultLockParams = {
    /** Vault id. */
    vaultId: string;
    /** The lock to retrieve. */
    lockId: string;
};

export type GetVaultLockResponse = {
    /** Vault lock id. */
    id: string;
    vaultId: string;
    network: string;
    tid: string;
    amount: string;
    /** The user that created the lock. Only this user can update or delete it. */
    owner: string;
    externalId?: string | undefined;
    /** The reason or note the lock was created with. */
    reason?: string | undefined;
    /** The address the locked funds are sent to on transfer. Set at creation and inherited on update. */
    beneficiary?: string | undefined;
    /** Set when the owner transferred the lock: the outgoing transfer sending `transferAmount` of the locked funds to the beneficiary. The funds stay locked until that transfer is confirmed, which deletes the lock. Cleared if the transfer fails, so the lock can be transferred again. */
    transferId?: string | undefined;
    /** Set with `transferId`: the amount being sent to the beneficiary, in minimum denomination. The remainder of the locked amount returns to the available balance when the lock is deleted. */
    transferAmount?: string | undefined;
    /** Set when this lock was created by an update: the lock it replaces. */
    replacesLockId?: string | undefined;
    /** Set when this lock was released by an update: the lock that replaced it. */
    replacedByLockId?: string | undefined;
    dateCreated: string;
    dateDeleted?: string | undefined;
};

export type GetVaultLockRequest = GetVaultLockParams

export type GetVaultQuarantineParams = {
    /** Vault id. */
    vaultId: string;
    /** The quarantine to retrieve. */
    quarantineId: string;
};

export type GetVaultQuarantineResponse = {
    /** Vault quarantine id. */
    id: string;
    vaultId: string;
    network: string;
    /** The transaction that deposited the quarantined funds. */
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
    /** Set when the quarantined funds have been released into the available balance. */
    dateReleased?: string | undefined;
    dateCreated: string;
};

export type GetVaultQuarantineRequest = GetVaultQuarantineParams

export type ListVaultAssetsParams = {
    /** Vault id. */
    vaultId: string;
};

export type ListVaultAssetsQuery = {
    showUnverified?: boolean | undefined;
    network?: string | undefined;
};

export type ListVaultAssetsResponse = {
    items: {
        kind: string;
        network: string;
        tid: string;
        decimals: number;
        symbol?: string | undefined;
        verified?: boolean | undefined;
        availableBalance: string;
        quarantinedBalance: string;
        lockedBalance: string;
        quotes?: {
            [x: string]: number;
        } | undefined;
    }[];
    /** Vault net worth in fiat, broken down by balance kind plus a total. */
    netWorth: {
        available: {
            [x: string]: number;
        };
        quarantined: {
            [x: string]: number;
        };
        locked: {
            [x: string]: number;
        };
        total: {
            [x: string]: number;
        };
    };
};

export type ListVaultAssetsRequest = ListVaultAssetsParams & { query?: ListVaultAssetsQuery }

export type ListVaultBalancesParams = {
    /** Vault id. */
    vaultId: string;
};

export type ListVaultBalancesQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    /** Vault balance kind. */
    kind?: ("Available" | "Outgoing" | "Fee" | "Incoming" | "Locked" | "Quarantined") | undefined;
    network?: string | undefined;
    tid?: string | undefined;
};

export type ListVaultBalancesResponse = {
    items: {
        id: string;
        /** Vault balance kind. */
        kind: "Available" | "Outgoing" | "Fee" | "Incoming" | "Locked" | "Quarantined";
        network: string;
        tid: string;
        amount: string;
        transferId?: string | undefined;
        quarantineId?: string | undefined;
        lockId?: string | undefined;
    }[];
    nextPageToken?: string | undefined;
};

export type ListVaultBalancesRequest = ListVaultBalancesParams & { query?: ListVaultBalancesQuery }

export type ListVaultHistoryParams = {
    /** Vault id. */
    vaultId: string;
};

export type ListVaultHistoryQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    /** Only items on these networks. Repeat the parameter to pass several. */
    network?: (("ArbitrumOne" | "ArbitrumSepolia" | "Arc" | "ArcTestnet" | "Areum" | "AvalancheC" | "AvalancheCFuji" | "Adi" | "AdiTestnet" | "AdiTestnetAb" | "Base" | "BaseSepolia" | "Berachain" | "BerachainBepolia" | "Besu" | "Besu2" | "Besu3" | "Besu4" | "Besu5" | "Besu6" | "BesuTestnet" | "BesuTestnet2" | "BesuTestnet3" | "BesuTestnet4" | "BesuTestnet5" | "Bitcoin" | "BitcoinSignet" | "BitcoinTestnet4" | "Bob" | "BobSepolia" | "Bsc" | "BscTestnet" | "Celo" | "CeloSepolia" | "Codex" | "CodexSepolia" | "Ethereum" | "EthereumClassic" | "EthereumClassicMordor" | "EthereumSepolia" | "EthereumHoodi" | "FlareC" | "FlareCCoston2" | "FlowEvm" | "FlowEvmTestnet" | "HyperEvm" | "HyperEvmTestnet" | "Ink" | "InkSepolia" | "Monad" | "MonadTestnet" | "Optimism" | "OptimismSepolia" | "Plasma" | "PlasmaTestnet" | "Plume" | "PlumeSepolia" | "Polygon" | "PolygonAmoy" | "Race" | "RaceSepolia" | "Rayls" | "RaylsTestnet" | "Robinhood" | "RobinhoodSepolia" | "SeiAtlantic2" | "SeiPacific1" | "Solana" | "SolanaDevnet" | "Sonic" | "SonicTestnet" | "Tempo" | "TempoModerato" | "Tsc" | "TscTestnet1" | "Xdc" | "XdcApothem" | "XLayer" | "XLayerSepolia") | ("ArbitrumOne" | "ArbitrumSepolia" | "Arc" | "ArcTestnet" | "Areum" | "AvalancheC" | "AvalancheCFuji" | "Adi" | "AdiTestnet" | "AdiTestnetAb" | "Base" | "BaseSepolia" | "Berachain" | "BerachainBepolia" | "Besu" | "Besu2" | "Besu3" | "Besu4" | "Besu5" | "Besu6" | "BesuTestnet" | "BesuTestnet2" | "BesuTestnet3" | "BesuTestnet4" | "BesuTestnet5" | "Bitcoin" | "BitcoinSignet" | "BitcoinTestnet4" | "Bob" | "BobSepolia" | "Bsc" | "BscTestnet" | "Celo" | "CeloSepolia" | "Codex" | "CodexSepolia" | "Ethereum" | "EthereumClassic" | "EthereumClassicMordor" | "EthereumSepolia" | "EthereumHoodi" | "FlareC" | "FlareCCoston2" | "FlowEvm" | "FlowEvmTestnet" | "HyperEvm" | "HyperEvmTestnet" | "Ink" | "InkSepolia" | "Monad" | "MonadTestnet" | "Optimism" | "OptimismSepolia" | "Plasma" | "PlasmaTestnet" | "Plume" | "PlumeSepolia" | "Polygon" | "PolygonAmoy" | "Race" | "RaceSepolia" | "Rayls" | "RaylsTestnet" | "Robinhood" | "RobinhoodSepolia" | "SeiAtlantic2" | "SeiPacific1" | "Solana" | "SolanaDevnet" | "Sonic" | "SonicTestnet" | "Tempo" | "TempoModerato" | "Tsc" | "TscTestnet1" | "Xdc" | "XdcApothem" | "XLayer" | "XLayerSepolia")[]) | undefined;
    /** Only items moving these assets, by token identifier. Repeat the parameter to pass several. Combine with `network`, as a token identifier can exist on several networks. */
    tid?: (string | string[]) | undefined;
    /** Only items of these kinds. Repeat the parameter to pass several. */
    kind?: (("IncomingTransfer" | "OutgoingTransfer" | "LockCreated" | "LockDeleted") | ("IncomingTransfer" | "OutgoingTransfer" | "LockCreated" | "LockDeleted")[]) | undefined;
};

export type ListVaultHistoryResponse = {
    /** Current page items. */
    items: ({
        /** The ledger event that opened this item. */
        id: string;
        /** Vault id. */
        vaultId: string;
        /** The vault wallet the item is on. */
        walletId: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the item was opened: the deposit, the transfer request or the lock event. */
        timestamp: string;
        network: string;
        /** The token identifier of the asset moved (e.g. `native:eth`, `erc20:0x...`). */
        tid: string;
        /** The amount moved, in minimum denomination: deposited for incoming transfers, sent for outgoing transfers, locked or unlocked for lock kinds. */
        amount: string;
        kind: "IncomingTransfer";
        /** `Quarantined` until a release is requested, `PendingPolicyApproval` while the release awaits policy approval, `Released` once the funds are available. */
        status: "Quarantined" | "PendingPolicyApproval" | "Released";
        /** Vault quarantine object: an incoming deposit held out of the available balance until released. */
        quarantine: {
            /** Vault quarantine id. */
            id: string;
            vaultId: string;
            network: string;
            /** The transaction that deposited the quarantined funds. */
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
            /** Set when the quarantined funds have been released into the available balance. */
            dateReleased?: string | undefined;
            dateCreated: string;
        };
        incomingTransfer: {
            txHash: string;
            index?: string | undefined;
            /** The addresses the funds came from. Empty when the on-chain transfer could not be resolved. */
            senders: string[];
            asset?: {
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
    } | {
        /** The ledger event that opened this item. */
        id: string;
        /** Vault id. */
        vaultId: string;
        /** The vault wallet the item is on. */
        walletId: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the item was opened: the deposit, the transfer request or the lock event. */
        timestamp: string;
        network: string;
        /** The token identifier of the asset moved (e.g. `native:eth`, `erc20:0x...`). */
        tid: string;
        /** The amount moved, in minimum denomination: deposited for incoming transfers, sent for outgoing transfers, locked or unlocked for lock kinds. */
        amount: string;
        kind: "OutgoingTransfer";
        /** `PendingPolicyApproval` while the transfer awaits policy approval, `InProgress` while it is being executed or awaits on-chain confirmation, then the settled outcome of the transfer. */
        status: "PendingPolicyApproval" | "InProgress" | "Confirmed" | "Failed" | "Rejected";
        transferRequest: {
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
        /** Set when the transfer sends locked funds: the lock they come from. */
        lock?: {
            /** Vault lock id. */
            id: string;
            vaultId: string;
            network: string;
            tid: string;
            amount: string;
            /** The user that created the lock. Only this user can update or delete it. */
            owner: string;
            externalId?: string | undefined;
            /** The reason or note the lock was created with. */
            reason?: string | undefined;
            /** The address the locked funds are sent to on transfer. Set at creation and inherited on update. */
            beneficiary?: string | undefined;
            /** Set when the owner transferred the lock: the outgoing transfer sending `transferAmount` of the locked funds to the beneficiary. The funds stay locked until that transfer is confirmed, which deletes the lock. Cleared if the transfer fails, so the lock can be transferred again. */
            transferId?: string | undefined;
            /** Set with `transferId`: the amount being sent to the beneficiary, in minimum denomination. The remainder of the locked amount returns to the available balance when the lock is deleted. */
            transferAmount?: string | undefined;
            /** Set when this lock was created by an update: the lock it replaces. */
            replacesLockId?: string | undefined;
            /** Set when this lock was released by an update: the lock that replaced it. */
            replacedByLockId?: string | undefined;
            dateCreated: string;
            dateDeleted?: string | undefined;
        } | undefined;
    } | {
        /** The ledger event that opened this item. */
        id: string;
        /** Vault id. */
        vaultId: string;
        /** The vault wallet the item is on. */
        walletId: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). When the item was opened: the deposit, the transfer request or the lock event. */
        timestamp: string;
        network: string;
        /** The token identifier of the asset moved (e.g. `native:eth`, `erc20:0x...`). */
        tid: string;
        /** The amount moved, in minimum denomination: deposited for incoming transfers, sent for outgoing transfers, locked or unlocked for lock kinds. */
        amount: string;
        kind: "LockCreated" | "LockDeleted";
        /** Vault lock object: funds manually locked for off-chain settlement or escrow. The owner can release them back to the vault or transfer them to the beneficiary. */
        lock: {
            /** Vault lock id. */
            id: string;
            vaultId: string;
            network: string;
            tid: string;
            amount: string;
            /** The user that created the lock. Only this user can update or delete it. */
            owner: string;
            externalId?: string | undefined;
            /** The reason or note the lock was created with. */
            reason?: string | undefined;
            /** The address the locked funds are sent to on transfer. Set at creation and inherited on update. */
            beneficiary?: string | undefined;
            /** Set when the owner transferred the lock: the outgoing transfer sending `transferAmount` of the locked funds to the beneficiary. The funds stay locked until that transfer is confirmed, which deletes the lock. Cleared if the transfer fails, so the lock can be transferred again. */
            transferId?: string | undefined;
            /** Set with `transferId`: the amount being sent to the beneficiary, in minimum denomination. The remainder of the locked amount returns to the available balance when the lock is deleted. */
            transferAmount?: string | undefined;
            /** Set when this lock was created by an update: the lock it replaces. */
            replacesLockId?: string | undefined;
            /** Set when this lock was released by an update: the lock that replaced it. */
            replacedByLockId?: string | undefined;
            dateCreated: string;
            dateDeleted?: string | undefined;
        };
    })[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListVaultHistoryRequest = ListVaultHistoryParams & { query?: ListVaultHistoryQuery }

export type ListVaultLocksParams = {
    /** Vault id. */
    vaultId: string;
};

export type ListVaultLocksQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    network?: string | undefined;
    tid?: string | undefined;
};

export type ListVaultLocksResponse = {
    /** Current page items. */
    items: {
        /** Vault lock id. */
        id: string;
        vaultId: string;
        network: string;
        tid: string;
        amount: string;
        /** The user that created the lock. Only this user can update or delete it. */
        owner: string;
        externalId?: string | undefined;
        /** The reason or note the lock was created with. */
        reason?: string | undefined;
        /** The address the locked funds are sent to on transfer. Set at creation and inherited on update. */
        beneficiary?: string | undefined;
        /** Set when the owner transferred the lock: the outgoing transfer sending `transferAmount` of the locked funds to the beneficiary. The funds stay locked until that transfer is confirmed, which deletes the lock. Cleared if the transfer fails, so the lock can be transferred again. */
        transferId?: string | undefined;
        /** Set with `transferId`: the amount being sent to the beneficiary, in minimum denomination. The remainder of the locked amount returns to the available balance when the lock is deleted. */
        transferAmount?: string | undefined;
        /** Set when this lock was created by an update: the lock it replaces. */
        replacesLockId?: string | undefined;
        /** Set when this lock was released by an update: the lock that replaced it. */
        replacedByLockId?: string | undefined;
        dateCreated: string;
        dateDeleted?: string | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListVaultLocksRequest = ListVaultLocksParams & { query?: ListVaultLocksQuery }

export type ListVaultQuarantinesParams = {
    /** Vault id. */
    vaultId: string;
};

export type ListVaultQuarantinesQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    network?: string | undefined;
};

export type ListVaultQuarantinesResponse = {
    /** Current page items. */
    items: {
        /** Vault quarantine id. */
        id: string;
        vaultId: string;
        network: string;
        /** The transaction that deposited the quarantined funds. */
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
        /** Set when the quarantined funds have been released into the available balance. */
        dateReleased?: string | undefined;
        dateCreated: string;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListVaultQuarantinesRequest = ListVaultQuarantinesParams & { query?: ListVaultQuarantinesQuery }

export type ListVaultsQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListVaultsResponse = {
    /** Current page items. */
    items: {
        /** Vault id. */
        id: string;
        orgId: string;
        name?: string | undefined;
        tags: string[];
        externalId?: string | undefined;
        dateCreated: string;
        dateUpdated: string;
        /** The vault's addresses. */
        addresses?: {
            walletId: string;
            network: string;
            address: string;
        }[] | undefined;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListVaultsRequest = { query?: ListVaultsQuery }

export type ReleaseQuarantineBody = {
    reason?: string | undefined;
};

export type ReleaseQuarantineParams = {
    /** Vault id. */
    vaultId: string;
    /** Vault quarantine id. */
    quarantineId: string;
};

export type ReleaseQuarantineResponse = {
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

export type ReleaseQuarantineRequest = ReleaseQuarantineParams & { body: ReleaseQuarantineBody }

export type ReleaseVaultLockParams = {
    /** Vault id. */
    vaultId: string;
    /** Vault lock id. */
    lockId: string;
};

export type ReleaseVaultLockResponse = {
    /** Vault lock id. */
    id: string;
    vaultId: string;
    network: string;
    tid: string;
    amount: string;
    /** The user that created the lock. Only this user can update or delete it. */
    owner: string;
    externalId?: string | undefined;
    /** The reason or note the lock was created with. */
    reason?: string | undefined;
    /** The address the locked funds are sent to on transfer. Set at creation and inherited on update. */
    beneficiary?: string | undefined;
    /** Set when the owner transferred the lock: the outgoing transfer sending `transferAmount` of the locked funds to the beneficiary. The funds stay locked until that transfer is confirmed, which deletes the lock. Cleared if the transfer fails, so the lock can be transferred again. */
    transferId?: string | undefined;
    /** Set with `transferId`: the amount being sent to the beneficiary, in minimum denomination. The remainder of the locked amount returns to the available balance when the lock is deleted. */
    transferAmount?: string | undefined;
    /** Set when this lock was created by an update: the lock it replaces. */
    replacesLockId?: string | undefined;
    /** Set when this lock was released by an update: the lock that replaced it. */
    replacedByLockId?: string | undefined;
    dateCreated: string;
    dateDeleted?: string | undefined;
};

export type ReleaseVaultLockRequest = ReleaseVaultLockParams

export type ReplaceVaultLockBody = {
    /** The new total locked amount, in minimum denomination. To release the lock entirely, use DeleteVaultLock instead. */
    amount: string;
    /** An optional reason or note for the update. */
    reason?: string | undefined;
};

export type ReplaceVaultLockParams = {
    /** Vault id. */
    vaultId: string;
    /** Vault lock id. */
    lockId: string;
};

export type ReplaceVaultLockResponse = {
    /** Vault lock id. */
    id: string;
    vaultId: string;
    network: string;
    tid: string;
    amount: string;
    /** The user that created the lock. Only this user can update or delete it. */
    owner: string;
    externalId?: string | undefined;
    /** The reason or note the lock was created with. */
    reason?: string | undefined;
    /** The address the locked funds are sent to on transfer. Set at creation and inherited on update. */
    beneficiary?: string | undefined;
    /** Set when the owner transferred the lock: the outgoing transfer sending `transferAmount` of the locked funds to the beneficiary. The funds stay locked until that transfer is confirmed, which deletes the lock. Cleared if the transfer fails, so the lock can be transferred again. */
    transferId?: string | undefined;
    /** Set with `transferId`: the amount being sent to the beneficiary, in minimum denomination. The remainder of the locked amount returns to the available balance when the lock is deleted. */
    transferAmount?: string | undefined;
    /** Set when this lock was created by an update: the lock it replaces. */
    replacesLockId?: string | undefined;
    /** Set when this lock was released by an update: the lock that replaced it. */
    replacedByLockId?: string | undefined;
    dateCreated: string;
    dateDeleted?: string | undefined;
};

export type ReplaceVaultLockRequest = ReplaceVaultLockParams & { body: ReplaceVaultLockBody }

export type TagVaultBody = {
    tags: string[];
};

export type TagVaultParams = {
    /** Vault id. */
    vaultId: string;
};

export type TagVaultResponse = {};

export type TagVaultRequest = TagVaultParams & { body: TagVaultBody }

export type TransferVaultLockBody = {
    /** The amount to send to the lock's beneficiary, in minimum denomination. At most the locked amount; the unsent remainder returns to the vault's available balance once the transfer is confirmed. */
    amount: string;
};

export type TransferVaultLockParams = {
    /** Vault id. */
    vaultId: string;
    /** Vault lock id. */
    lockId: string;
};

export type TransferVaultLockResponse = {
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

export type TransferVaultLockRequest = TransferVaultLockParams & { body: TransferVaultLockBody }

export type UntagVaultBody = {
    tags: string[];
};

export type UntagVaultParams = {
    /** Vault id. */
    vaultId: string;
};

export type UntagVaultResponse = {};

export type UntagVaultRequest = UntagVaultParams & { body: UntagVaultBody }

export type UpdateVaultBody = {
    name?: string | undefined;
    externalId?: string | undefined;
};

export type UpdateVaultParams = {
    /** Vault id. */
    vaultId: string;
};

export type UpdateVaultResponse = {
    /** Vault id. */
    id: string;
    orgId: string;
    name?: string | undefined;
    tags: string[];
    externalId?: string | undefined;
    dateCreated: string;
    dateUpdated: string;
    /** The vault's addresses. */
    addresses?: {
        walletId: string;
        network: string;
        address: string;
    }[] | undefined;
};

export type UpdateVaultRequest = UpdateVaultParams & { body: UpdateVaultBody }

