export type CreateVerifiedAssetBody = {
    network: string;
    /** The token identifier. Its kind must match the network: `erc20:<contract>` on EVM networks, `spl:<mint>` or `spl2022:<mint>` on Solana, `trc20:<contract>` on Tron, `cip56:<instrumentAdmin>/<instrumentId>` on Canton (Canton Coin excluded). */
    tid: string;
};

export type CreateVerifiedAssetResponse = {};

export type CreateVerifiedAssetRequest = { body: CreateVerifiedAssetBody }

export type DeleteVerifiedAssetParams = {
    /** Org verified asset id. */
    verifiedAssetId: string;
};

export type DeleteVerifiedAssetResponse = {};

export type DeleteVerifiedAssetRequest = DeleteVerifiedAssetParams

export type ListVerifiedAssetsQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
    sort?: ("asc" | "desc") | undefined;
    network?: string | undefined;
};

export type ListVerifiedAssetsResponse = {
    /** Current page items. */
    items: {
        /** Org verified asset id. */
        id: string;
        network: string;
        tid: string;
        /** @deprecated Use `tid`. The token contract or mint address, absent for tokens without one. */
        address?: string | undefined;
        name: string;
        symbol?: string | undefined;
        dateCreated: string;
    }[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListVerifiedAssetsRequest = { query?: ListVerifiedAssetsQuery }

