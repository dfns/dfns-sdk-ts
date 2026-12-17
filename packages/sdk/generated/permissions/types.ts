export type ArchivePermissionBody = {
    /** @deprecated - use "deletePermission" method instead */
    isArchived: boolean;
};

export type ArchivePermissionParams = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
};

export type ArchivePermissionResponse = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    id: string;
    /** Human-readable name of the permission (role). */
    name: string;
    /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
    operations: string[];
    /** Current status of the permission. */
    status: "Active";
    /** Whether this permission is system-managed and cannot be modified. */
    isImmutable: boolean;
    /** Whether this permission has been archived (soft-deleted). */
    isArchived: boolean;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was last updated. */
    dateUpdated: string;
};

export type ArchivePermissionRequest = ArchivePermissionParams & { body: ArchivePermissionBody }

export type AssignPermissionBody = {
    /** ID of the identity to assign the permission to. Can be a user ID, a service account ID, a personal access token (PAT) ID, or a user group ID. A permission assigned to a user group applies to every member of the group. */
    identityId: string;
};

export type AssignPermissionParams = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
};

export type AssignPermissionResponse = {
    /** ID of the permission assignment. */
    id: string;
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
    /** ID of the identity the permission is assigned to. Can be a user ID, a service account ID, a personal access token (PAT) ID, or a user group ID. */
    identityId: string;
    /** Whether this assignment is system-managed and cannot be modified. */
    isImmutable: boolean;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the assignment was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the assignment was last updated. */
    dateUpdated: string;
};

export type AssignPermissionRequest = AssignPermissionParams & { body: AssignPermissionBody }

export type CreateAssignmentBody = AssignPermissionBody

export type CreateAssignmentParams = AssignPermissionParams

export type CreateAssignmentResponse = AssignPermissionResponse

export type CreateAssignmentRequest = AssignPermissionRequest

export type CreatePermissionBody = {
    /** Human-readable name for the permission (role). */
    name: string;
    /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
    operations: (("Auth:Logs:Read" | "Auth:Users:Create" | "Auth:Users:Read" | "Auth:Users:Update" | "Auth:Users:Activate" | "Auth:Users:Deactivate" | "Auth:Users:Delete" | "Auth:UserGroups:Create" | "Auth:UserGroups:Read" | "Auth:UserGroups:Update" | "Auth:UserGroups:Delete" | "Auth:UserGroups:Members:Read" | "Auth:UserGroups:Members:Add" | "Auth:UserGroups:Members:Remove" | "Auth:ServiceAccounts:Create" | "Auth:ServiceAccounts:Read" | "Auth:ServiceAccounts:Update" | "Auth:ServiceAccounts:Activate" | "Auth:ServiceAccounts:Deactivate" | "Auth:ServiceAccounts:Delete" | "Auth:Pats:Create" | "Auth:Delegated:Register" | "Auth:Delegated:Login" | "Auth:Delegated:Recover" | "Agreements:Read" | "Agreements:Accept" | "Custodians:Create" | "Custodians:Read" | "Custodians:Delete" | "Custodians:Addresses:Create" | "Custodians:Transfers:Create" | "Exchanges:Create" | "Exchanges:Read" | "Exchanges:Delete" | "Exchanges:Deposits:Create" | "Exchanges:Withdrawals:Create" | "FeeSponsors:Create" | "FeeSponsors:Read" | "FeeSponsors:Update" | "FeeSponsors:Delete" | "FeeSponsors:Use" | "Orgs:Read" | "Orgs:Update" | "Orgs:Settings:Read" | "Orgs:Settings:Update" | "Permissions:Create" | "Permissions:Read" | "Permissions:Update" | "Permissions:Assign" | "Permissions:Revoke" | "Permissions:Delete" | "Permissions:Assignments:Read" | "Policies:Create" | "Policies:Read" | "Policies:Update" | "Policies:Delete" | "Policies:Evaluations:Read" | "Policies:Evaluations:Vote" | "Registry:Addresses:Create" | "Registry:Addresses:Read" | "Registry:Addresses:Update" | "Registry:Addresses:Delete" | "Registry:ContractSchemas:Create" | "Registry:ContractSchemas:Read" | "Registry:ContractSchemas:Delete" | "Registry:VerifiedAssets:Create" | "Registry:VerifiedAssets:Read" | "Registry:VerifiedAssets:Delete" | "Stakes:Create" | "Stakes:Read" | "Stakes:Update" | "Swaps:Create" | "Swaps:Read" | "Payouts:Create" | "Payouts:Read" | "Payouts:Update" | "Payins:Create" | "Payins:Read" | "Allocations:Create" | "Allocations:Update" | "Allocations:Read" | "Tokens:Create" | "Tokens:Read" | "Tokens:AgentAction" | "Tokens:OwnerAction" | "Tokens:Actions:Read" | "Tokens:Navs:Create" | "Tokens:Navs:Read" | "Tokens:Orders:Read" | "Tokens:Orders:Create" | "Tokens:Orders:Settle" | "Tokens:Orders:Cancel" | "Keys:Create" | "Keys:Read" | "Keys:Update" | "Keys:Reuse" | "Keys:Delegate" | "Keys:Import" | "Keys:Export" | "Keys:Delete" | "Keys:Vrf:Derive" | "Keys:ChildKeys:Create" | "Keys:Signatures:Create" | "Keys:Signatures:Read" | "KeyStores:Read" | "KeyStores:Instructions:Cancel" | "KeyStores:Instructions:Fleets:Create" | "KeyStores:Instructions:Fleets:Clone" | "KeyStores:Instructions:Fleets:Users:Add" | "KeyStores:Instructions:Fleets:Keys:Harvest" | "KeyStores:Instructions:Fleets:Provisioners:Add" | "KeyStores:Instructions:Keys:ProveControl" | "KeyStores:Instructions:Keys:Sign" | "Networks:Canton:Validators:Create" | "Networks:Canton:Validators:Read" | "Networks:Canton:Validators:Update" | "Networks:Canton:Validators:Delete" | "Networks:Transactions:Reindex" | "Wallets:Create" | "Wallets:Read" | "Wallets:Update" | "Wallets:Tags:Add" | "Wallets:Tags:Remove" | "Wallets:Transactions:Create" | "Wallets:Transactions:Read" | "Wallets:Transactions:Abort" | "Wallets:Transfers:Create" | "Wallets:Transfers:Read" | "Wallets:Transfers:Abort" | "Wallets:Offers:Read" | "Wallets:Offers:Settle" | "AddressWatches:Create" | "AddressWatches:Read" | "AddressWatches:Delete" | "Vaults:Create" | "Vaults:Read" | "Vaults:Update" | "Vaults:Tags:Add" | "Vaults:Tags:Remove" | "Vaults:Quarantines:Release" | "Vaults:Locks:Create" | "Vaults:Locks:Release" | "Vaults:Locks:Transfer" | "Vaults:Transfers:Create" | "Webhooks:Create" | "Webhooks:Read" | "Webhooks:Update" | "Webhooks:Delete" | "Webhooks:Ping" | "Webhooks:Events:Read" | "Billing:Read" | "Billing:Manage" | "Activities:Read" | "Analytics:Read") | ("Auth:Register:Delegated" | "Auth:Login:Delegated" | "Auth:Recover:Delegated" | "Agreements:Acceptance:Create" | "Agreements:Acceptance:Read" | "Events:Read" | "Permissions:Archive" | "Policies:Archive" | "Policies:Approvals:Read" | "Policies:Approvals:Approve" | "Signers:ListSigners" | "Payouts:Write" | "Keys:Derive" | "Networks:CantonValidators:Create" | "Networks:CantonValidators:Read" | "Networks:CantonValidators:Update" | "Networks:CantonValidators:Delete" | "Wallets:Tags:Delete" | "Vaults:Tags:Delete" | "Vaults:Addresses:Create" | "Vaults:Locks:Delete" | "Billing:Write" | "KeyStores:Fleets:Cancel" | "KeyStores:Fleets:Create" | "KeyStores:Fleets:Clone" | "KeyStores:Fleets:AddMacUser" | "KeyStores:Fleets:AddProvisioner" | "KeyStores:Fleets:KeyHarvest" | "KeyStores:ProofOfControl:Create" | "KeyStores:OnchainSignatures:Create"))[];
};

export type CreatePermissionResponse = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    id: string;
    /** Human-readable name of the permission (role). */
    name: string;
    /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
    operations: string[];
    /** Current status of the permission. */
    status: "Active";
    /** Whether this permission is system-managed and cannot be modified. */
    isImmutable: boolean;
    /** Whether this permission has been archived (soft-deleted). */
    isArchived: boolean;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was last updated. */
    dateUpdated: string;
};

export type CreatePermissionRequest = { body: CreatePermissionBody }

export type DeletePermissionParams = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
};

export type DeletePermissionResponse = {};

export type DeletePermissionRequest = DeletePermissionParams

export type GetPermissionParams = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
};

export type GetPermissionResponse = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    id: string;
    /** Human-readable name of the permission (role). */
    name: string;
    /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
    operations: string[];
    /** Current status of the permission. */
    status: "Active";
    /** Whether this permission is system-managed and cannot be modified. */
    isImmutable: boolean;
    /** Whether this permission has been archived (soft-deleted). */
    isArchived: boolean;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was last updated. */
    dateUpdated: string;
} & {
    pendingChangeRequest?: {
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
    } | undefined;
};

export type GetPermissionRequest = GetPermissionParams

export type ListAssignmentsParams = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
};

export type ListAssignmentsQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListAssignmentsResponse = {
    /** Current page items. */
    items: ({
        /** ID of the permission assignment. */
        id: string;
        /** ID of the permission (also referred to as "role" in the dashboard). */
        permissionId: string;
        /** ID of the identity the permission is assigned to. Can be a user ID, a service account ID, a personal access token (PAT) ID, or a user group ID. */
        identityId: string;
        /** Whether this assignment is system-managed and cannot be modified. */
        isImmutable: boolean;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the assignment was created. */
        dateCreated: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the assignment was last updated. */
        dateUpdated: string;
    } & {
        pendingChangeRequest?: {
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
        } | undefined;
    })[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListAssignmentsRequest = ListAssignmentsParams & { query?: ListAssignmentsQuery }

export type ListPermissionsQuery = {
    /** Maximum number of items to return. */
    limit?: number | undefined;
    /** Opaque token used to retrieve the next page. Returned as `nextPageToken` from the previous request. */
    paginationToken?: string | undefined;
};

export type ListPermissionsResponse = {
    /** Current page items. */
    items: ({
        /** ID of the permission (also referred to as "role" in the dashboard). */
        id: string;
        /** Human-readable name of the permission (role). */
        name: string;
        /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
        operations: string[];
        /** Current status of the permission. */
        status: "Active";
        /** Whether this permission is system-managed and cannot be modified. */
        isImmutable: boolean;
        /** Whether this permission has been archived (soft-deleted). */
        isArchived: boolean;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was created. */
        dateCreated: string;
        /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was last updated. */
        dateUpdated: string;
    } & {
        pendingChangeRequest?: {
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
        } | undefined;
    })[];
    /** token to use as `paginationToken` to request the next page. */
    nextPageToken?: string | undefined;
};

export type ListPermissionsRequest = { query?: ListPermissionsQuery }

export type RevokePermissionBody = {
    /** If true, revokes without checking that the org keeps an admin or that policy approvers keep their vote. */
    force?: boolean | undefined;
} | undefined;

export type RevokePermissionParams = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
    /** ID of the permission assignment. */
    assignmentId: string;
};

export type RevokePermissionResponse = void | undefined;

export type RevokePermissionRequest = RevokePermissionParams & { body?: RevokePermissionBody }

export type DeleteAssignmentBody = RevokePermissionBody

export type DeleteAssignmentParams = RevokePermissionParams

export type DeleteAssignmentResponse = RevokePermissionResponse

export type DeleteAssignmentRequest = RevokePermissionRequest

export type UpdatePermissionBody = {
    /** New name for the permission (role). */
    name?: string | undefined;
    /** New list of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
    operations?: (("Auth:Logs:Read" | "Auth:Users:Create" | "Auth:Users:Read" | "Auth:Users:Update" | "Auth:Users:Activate" | "Auth:Users:Deactivate" | "Auth:Users:Delete" | "Auth:UserGroups:Create" | "Auth:UserGroups:Read" | "Auth:UserGroups:Update" | "Auth:UserGroups:Delete" | "Auth:UserGroups:Members:Read" | "Auth:UserGroups:Members:Add" | "Auth:UserGroups:Members:Remove" | "Auth:ServiceAccounts:Create" | "Auth:ServiceAccounts:Read" | "Auth:ServiceAccounts:Update" | "Auth:ServiceAccounts:Activate" | "Auth:ServiceAccounts:Deactivate" | "Auth:ServiceAccounts:Delete" | "Auth:Pats:Create" | "Auth:Delegated:Register" | "Auth:Delegated:Login" | "Auth:Delegated:Recover" | "Agreements:Read" | "Agreements:Accept" | "Custodians:Create" | "Custodians:Read" | "Custodians:Delete" | "Custodians:Addresses:Create" | "Custodians:Transfers:Create" | "Exchanges:Create" | "Exchanges:Read" | "Exchanges:Delete" | "Exchanges:Deposits:Create" | "Exchanges:Withdrawals:Create" | "FeeSponsors:Create" | "FeeSponsors:Read" | "FeeSponsors:Update" | "FeeSponsors:Delete" | "FeeSponsors:Use" | "Orgs:Read" | "Orgs:Update" | "Orgs:Settings:Read" | "Orgs:Settings:Update" | "Permissions:Create" | "Permissions:Read" | "Permissions:Update" | "Permissions:Assign" | "Permissions:Revoke" | "Permissions:Delete" | "Permissions:Assignments:Read" | "Policies:Create" | "Policies:Read" | "Policies:Update" | "Policies:Delete" | "Policies:Evaluations:Read" | "Policies:Evaluations:Vote" | "Registry:Addresses:Create" | "Registry:Addresses:Read" | "Registry:Addresses:Update" | "Registry:Addresses:Delete" | "Registry:ContractSchemas:Create" | "Registry:ContractSchemas:Read" | "Registry:ContractSchemas:Delete" | "Registry:VerifiedAssets:Create" | "Registry:VerifiedAssets:Read" | "Registry:VerifiedAssets:Delete" | "Stakes:Create" | "Stakes:Read" | "Stakes:Update" | "Swaps:Create" | "Swaps:Read" | "Payouts:Create" | "Payouts:Read" | "Payouts:Update" | "Payins:Create" | "Payins:Read" | "Allocations:Create" | "Allocations:Update" | "Allocations:Read" | "Tokens:Create" | "Tokens:Read" | "Tokens:AgentAction" | "Tokens:OwnerAction" | "Tokens:Actions:Read" | "Tokens:Navs:Create" | "Tokens:Navs:Read" | "Tokens:Orders:Read" | "Tokens:Orders:Create" | "Tokens:Orders:Settle" | "Tokens:Orders:Cancel" | "Keys:Create" | "Keys:Read" | "Keys:Update" | "Keys:Reuse" | "Keys:Delegate" | "Keys:Import" | "Keys:Export" | "Keys:Delete" | "Keys:Vrf:Derive" | "Keys:ChildKeys:Create" | "Keys:Signatures:Create" | "Keys:Signatures:Read" | "KeyStores:Read" | "KeyStores:Instructions:Cancel" | "KeyStores:Instructions:Fleets:Create" | "KeyStores:Instructions:Fleets:Clone" | "KeyStores:Instructions:Fleets:Users:Add" | "KeyStores:Instructions:Fleets:Keys:Harvest" | "KeyStores:Instructions:Fleets:Provisioners:Add" | "KeyStores:Instructions:Keys:ProveControl" | "KeyStores:Instructions:Keys:Sign" | "Networks:Canton:Validators:Create" | "Networks:Canton:Validators:Read" | "Networks:Canton:Validators:Update" | "Networks:Canton:Validators:Delete" | "Networks:Transactions:Reindex" | "Wallets:Create" | "Wallets:Read" | "Wallets:Update" | "Wallets:Tags:Add" | "Wallets:Tags:Remove" | "Wallets:Transactions:Create" | "Wallets:Transactions:Read" | "Wallets:Transactions:Abort" | "Wallets:Transfers:Create" | "Wallets:Transfers:Read" | "Wallets:Transfers:Abort" | "Wallets:Offers:Read" | "Wallets:Offers:Settle" | "AddressWatches:Create" | "AddressWatches:Read" | "AddressWatches:Delete" | "Vaults:Create" | "Vaults:Read" | "Vaults:Update" | "Vaults:Tags:Add" | "Vaults:Tags:Remove" | "Vaults:Quarantines:Release" | "Vaults:Locks:Create" | "Vaults:Locks:Release" | "Vaults:Locks:Transfer" | "Vaults:Transfers:Create" | "Webhooks:Create" | "Webhooks:Read" | "Webhooks:Update" | "Webhooks:Delete" | "Webhooks:Ping" | "Webhooks:Events:Read" | "Billing:Read" | "Billing:Manage" | "Activities:Read" | "Analytics:Read") | ("Auth:Register:Delegated" | "Auth:Login:Delegated" | "Auth:Recover:Delegated" | "Agreements:Acceptance:Create" | "Agreements:Acceptance:Read" | "Events:Read" | "Permissions:Archive" | "Policies:Archive" | "Policies:Approvals:Read" | "Policies:Approvals:Approve" | "Signers:ListSigners" | "Payouts:Write" | "Keys:Derive" | "Networks:CantonValidators:Create" | "Networks:CantonValidators:Read" | "Networks:CantonValidators:Update" | "Networks:CantonValidators:Delete" | "Wallets:Tags:Delete" | "Vaults:Tags:Delete" | "Vaults:Addresses:Create" | "Vaults:Locks:Delete" | "Billing:Write" | "KeyStores:Fleets:Cancel" | "KeyStores:Fleets:Create" | "KeyStores:Fleets:Clone" | "KeyStores:Fleets:AddMacUser" | "KeyStores:Fleets:AddProvisioner" | "KeyStores:Fleets:KeyHarvest" | "KeyStores:ProofOfControl:Create" | "KeyStores:OnchainSignatures:Create"))[] | undefined;
};

export type UpdatePermissionParams = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    permissionId: string;
};

export type UpdatePermissionResponse = {
    /** ID of the permission (also referred to as "role" in the dashboard). */
    id: string;
    /** Human-readable name of the permission (role). */
    name: string;
    /** List of API operations this permission grants access to. See [Permissions List](https://docs.dfns.co/core-concepts/roles-and-permissions#list-of-permissions) for available operations. */
    operations: string[];
    /** Current status of the permission. */
    status: "Active";
    /** Whether this permission is system-managed and cannot be modified. */
    isImmutable: boolean;
    /** Whether this permission has been archived (soft-deleted). */
    isArchived: boolean;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was created. */
    dateCreated: string;
    /** [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date (must be UTC). Date the permission was last updated. */
    dateUpdated: string;
};

export type UpdatePermissionRequest = UpdatePermissionParams & { body: UpdatePermissionBody }

