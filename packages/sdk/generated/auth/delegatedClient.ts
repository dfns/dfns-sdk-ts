import { BaseAuthApi, SignUserActionChallengeRequest, UserActionChallengeResponse } from '../../baseAuthApi'
import { DfnsDelegatedApiClientOptions } from '../../dfnsDelegatedApiClient'
import { simpleFetch } from '../../utils/fetch'
import { buildPathAndQuery } from '../../utils/url'
import * as T from './types'

export class DelegatedAuthClient {
  constructor(private apiOptions: DfnsDelegatedApiClientOptions) {}

  async activateCredentialInit(request: T.ActivateCredentialRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/credentials/activate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async activateCredentialComplete(
    request: T.ActivateCredentialRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.ActivateCredentialResponse> {
    const path = buildPathAndQuery('/auth/credentials/activate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async activatePersonalAccessTokenInit(request: T.ActivatePersonalAccessTokenRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId/activate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async activatePersonalAccessTokenComplete(
    request: T.ActivatePersonalAccessTokenRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.ActivatePersonalAccessTokenResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId/activate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async activateServiceAccountInit(request: T.ActivateServiceAccountRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId/activate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async activateServiceAccountComplete(
    request: T.ActivateServiceAccountRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.ActivateServiceAccountResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId/activate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async activateUserInit(request: T.ActivateUserRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/users/:userId/activate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async activateUserComplete(
    request: T.ActivateUserRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.ActivateUserResponse> {
    const path = buildPathAndQuery('/auth/users/:userId/activate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async addUserGroupMembersInit(request: T.AddUserGroupMembersRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId/members', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async addUserGroupMembersComplete(
    request: T.AddUserGroupMembersRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.AddUserGroupMembersResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId/members', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createCredentialInit(request: T.CreateCredentialRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/credentials', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createCredentialComplete(
    request: T.CreateCredentialRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateCredentialResponse> {
    const path = buildPathAndQuery('/auth/credentials', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createCredentialChallenge(request: T.CreateCredentialChallengeRequest): Promise<T.CreateCredentialChallengeResponse> {
    const path = buildPathAndQuery('/auth/credentials/init', {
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

  /** @deprecated, use createCredentialChallenge instead */
  async createUserCredentialChallenge(request: T.CreateCredentialChallengeRequest): Promise<T.CreateCredentialChallengeResponse> {
    return this.createCredentialChallenge(request)
  }

  async createCredentialChallengeWithCode(request: T.CreateCredentialChallengeWithCodeRequest): Promise<T.CreateCredentialChallengeWithCodeResponse> {
    const path = buildPathAndQuery('/auth/credentials/code/init', {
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

  async createCredentialCodeInit(request: T.CreateCredentialCodeRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/credentials/code', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createCredentialCodeComplete(
    request: T.CreateCredentialCodeRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateCredentialCodeResponse> {
    const path = buildPathAndQuery('/auth/credentials/code', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createCredentialWithCode(request: T.CreateCredentialWithCodeRequest): Promise<T.CreateCredentialWithCodeResponse> {
    const path = buildPathAndQuery('/auth/credentials/code/verify', {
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

  async createDelegatedRecoveryChallengeInit(request: T.CreateDelegatedRecoveryChallengeRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/recover/user/delegated', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createDelegatedRecoveryChallengeComplete(
    request: T.CreateDelegatedRecoveryChallengeRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateDelegatedRecoveryChallengeResponse> {
    const path = buildPathAndQuery('/auth/recover/user/delegated', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createDelegatedRegistrationChallengeInit(request: T.CreateDelegatedRegistrationChallengeRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/registration/delegated', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createDelegatedRegistrationChallengeComplete(
    request: T.CreateDelegatedRegistrationChallengeRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateDelegatedRegistrationChallengeResponse> {
    const path = buildPathAndQuery('/auth/registration/delegated', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createLoginChallenge(request: T.CreateLoginChallengeRequest): Promise<T.CreateLoginChallengeResponse> {
    const path = buildPathAndQuery('/auth/login/init', {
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

  async createPersonalAccessTokenInit(request: T.CreatePersonalAccessTokenRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/pats', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createPersonalAccessTokenComplete(
    request: T.CreatePersonalAccessTokenRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreatePersonalAccessTokenResponse> {
    const path = buildPathAndQuery('/auth/pats', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createRecoveryChallenge(request: T.CreateRecoveryChallengeRequest): Promise<T.CreateRecoveryChallengeResponse> {
    const path = buildPathAndQuery('/auth/recover/user/init', {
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

  async createRegistrationChallenge(request: T.CreateRegistrationChallengeRequest): Promise<T.CreateRegistrationChallengeResponse> {
    const path = buildPathAndQuery('/auth/registration/init', {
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

  async createSecretsImportSession(): Promise<T.CreateSecretsImportSessionResponse> {
    const path = buildPathAndQuery('/auth/secrets/import-sessions', {
      path: {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'POST',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createServiceAccountInit(request: T.CreateServiceAccountRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/service-accounts', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createServiceAccountComplete(
    request: T.CreateServiceAccountRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateServiceAccountResponse> {
    const path = buildPathAndQuery('/auth/service-accounts', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createServiceAccountCredentialInit(request: T.CreateServiceAccountCredentialRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/credentials', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createServiceAccountCredentialComplete(
    request: T.CreateServiceAccountCredentialRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateServiceAccountCredentialResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/credentials', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createSocialRegistrationChallenge(request: T.CreateSocialRegistrationChallengeRequest): Promise<T.CreateSocialRegistrationChallengeResponse> {
    const path = buildPathAndQuery('/auth/registration/social', {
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

  async createUserInit(request: T.CreateUserRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/users', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createUserComplete(
    request: T.CreateUserRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateUserResponse> {
    const path = buildPathAndQuery('/auth/users', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async createUserActionChallenge(request: T.CreateUserActionChallengeRequest): Promise<T.CreateUserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/action/init', {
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

  /** @deprecated, use createUserActionChallenge instead */
  async createUserActionSignatureChallenge(request: T.CreateUserActionChallengeRequest): Promise<T.CreateUserActionChallengeResponse> {
    return this.createUserActionChallenge(request)
  }

  async createUserActionSignature(request: T.CreateUserActionSignatureRequest): Promise<T.CreateUserActionSignatureResponse> {
    const path = buildPathAndQuery('/auth/action', {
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

  async createUserGroupInit(request: T.CreateUserGroupRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/user-groups', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async createUserGroupComplete(
    request: T.CreateUserGroupRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.CreateUserGroupResponse> {
    const path = buildPathAndQuery('/auth/user-groups', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deactivateCredentialInit(request: T.DeactivateCredentialRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/credentials/deactivate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async deactivateCredentialComplete(
    request: T.DeactivateCredentialRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeactivateCredentialResponse> {
    const path = buildPathAndQuery('/auth/credentials/deactivate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deactivatePersonalAccessTokenInit(request: T.DeactivatePersonalAccessTokenRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId/deactivate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deactivatePersonalAccessTokenComplete(
    request: T.DeactivatePersonalAccessTokenRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeactivatePersonalAccessTokenResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId/deactivate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deactivateServiceAccountInit(request: T.DeactivateServiceAccountRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId/deactivate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async deactivateServiceAccountComplete(
    request: T.DeactivateServiceAccountRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeactivateServiceAccountResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId/deactivate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deactivateUserInit(request: T.DeactivateUserRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/users/:userId/deactivate', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async deactivateUserComplete(
    request: T.DeactivateUserRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeactivateUserResponse> {
    const path = buildPathAndQuery('/auth/users/:userId/deactivate', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async delegatedLoginInit(request: T.DelegatedLoginRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/login/delegated', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async delegatedLoginComplete(
    request: T.DelegatedLoginRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DelegatedLoginResponse> {
    const path = buildPathAndQuery('/auth/login/delegated', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deleteCredentialInit(request: T.DeleteCredentialRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/credentials/:credentialUuid', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deleteCredentialComplete(
    request: T.DeleteCredentialRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeleteCredentialResponse> {
    const path = buildPathAndQuery('/auth/credentials/:credentialUuid', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deletePersonalAccessTokenInit(request: T.DeletePersonalAccessTokenRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deletePersonalAccessTokenComplete(
    request: T.DeletePersonalAccessTokenRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeletePersonalAccessTokenResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deleteServiceAccountInit(request: T.DeleteServiceAccountRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId', {
      path: request ?? {},
      query: request.query ?? {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deleteServiceAccountComplete(
    request: T.DeleteServiceAccountRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeleteServiceAccountResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deleteServiceAccountCredentialInit(request: T.DeleteServiceAccountCredentialRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/credentials/:credentialUuid', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deleteServiceAccountCredentialComplete(
    request: T.DeleteServiceAccountCredentialRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeleteServiceAccountCredentialResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/credentials/:credentialUuid', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deleteUserInit(request: T.DeleteUserRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/users/:userId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deleteUserComplete(
    request: T.DeleteUserRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeleteUserResponse> {
    const path = buildPathAndQuery('/auth/users/:userId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async deleteUserGroupInit(request: T.DeleteUserGroupRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify({}),
      },
      this.apiOptions
    )

    return challenge
  }

  async deleteUserGroupComplete(
    request: T.DeleteUserGroupRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.DeleteUserGroupResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: {},
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async exchangeAccessToken(request: T.ExchangeAccessTokenRequest): Promise<T.ExchangeAccessTokenResponse> {
    const path = buildPathAndQuery('/auth/tokens', {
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

  async getAuditLog(request: T.GetAuditLogRequest): Promise<T.GetAuditLogResponse> {
    const path = buildPathAndQuery('/auth/action/logs/:id', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getPersonalAccessToken(request: T.GetPersonalAccessTokenRequest): Promise<T.GetPersonalAccessTokenResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getServiceAccount(request: T.GetServiceAccountRequest): Promise<T.GetServiceAccountResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getUser(request: T.GetUserRequest): Promise<T.GetUserResponse> {
    const path = buildPathAndQuery('/auth/users/:userId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async getUserGroup(request: T.GetUserGroupRequest): Promise<T.GetUserGroupResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async inviteTenantUserInit(request: T.InviteTenantUserRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/users/invite', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'POST',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async inviteTenantUserComplete(
    request: T.InviteTenantUserRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.InviteTenantUserResponse> {
    const path = buildPathAndQuery('/auth/users/invite', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'POST',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listAuditLogs(request?: T.ListAuditLogsRequest): Promise<T.ListAuditLogsResponse> {
    const path = buildPathAndQuery('/auth/action/logs', {
      path: request ?? {},
      query: request?.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listCredentials(): Promise<T.ListCredentialsResponse> {
    const path = buildPathAndQuery('/auth/credentials', {
      path: {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  /** @deprecated, use listCredentials instead */
  async listUserCredentials(): Promise<T.ListCredentialsResponse> {
    return this.listCredentials()
  }

  async listPersonalAccessTokens(): Promise<T.ListPersonalAccessTokensResponse> {
    const path = buildPathAndQuery('/auth/pats', {
      path: {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listServiceAccounts(): Promise<T.ListServiceAccountsResponse> {
    const path = buildPathAndQuery('/auth/service-accounts', {
      path: {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listUserGroupMembers(request: T.ListUserGroupMembersRequest): Promise<T.ListUserGroupMembersResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId/members', {
      path: request ?? {},
      query: request.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listUserGroups(request?: T.ListUserGroupsRequest): Promise<T.ListUserGroupsResponse> {
    const path = buildPathAndQuery('/auth/user-groups', {
      path: request ?? {},
      query: request?.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async listUsers(request?: T.ListUsersRequest): Promise<T.ListUsersResponse> {
    const path = buildPathAndQuery('/auth/users', {
      path: request ?? {},
      query: request?.query ?? {},
    })

    const response = await simpleFetch(path, {
      method: 'GET',
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async login(request: T.LoginRequest): Promise<T.LoginResponse> {
    const path = buildPathAndQuery('/auth/login', {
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

  async logout(request?: T.LogoutRequest): Promise<T.LogoutResponse> {
    const path = buildPathAndQuery('/auth/logout', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request?.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async oidcLogin(request: T.OidcLoginRequest): Promise<T.OidcLoginResponse> {
    const path = buildPathAndQuery('/auth/login/oidc', {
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

  async oidcLoginCredentials(request: T.OidcLoginCredentialsRequest): Promise<T.OidcLoginCredentialsResponse> {
    const path = buildPathAndQuery('/auth/login/oidc/credentials', {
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

  async oidcLoginInit(request: T.OidcLoginInitRequest): Promise<T.OidcLoginInitResponse> {
    const path = buildPathAndQuery('/auth/login/oidc/init', {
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

  async recover(request: T.RecoverRequest): Promise<T.RecoverResponse> {
    const path = buildPathAndQuery('/auth/recover/user', {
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

  /** @deprecated, use recover instead */
  async createUserRecovery(request: T.RecoverRequest): Promise<T.RecoverResponse> {
    return this.recover(request)
  }

  async register(request: T.RegisterRequest): Promise<T.RegisterResponse> {
    const path = buildPathAndQuery('/auth/registration', {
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

  /** @deprecated, use register instead */
  async createUserRegistration(request: T.RegisterRequest): Promise<T.RegisterResponse> {
    return this.register(request)
  }

  async registerEndUser(request: T.RegisterEndUserRequest): Promise<T.RegisterEndUserResponse> {
    const path = buildPathAndQuery('/auth/registration/enduser', {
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

  async releasePasswordProtectedKey(request: T.ReleasePasswordProtectedKeyRequest): Promise<T.ReleasePasswordProtectedKeyResponse> {
    const path = buildPathAndQuery('/auth/credentials/ppk/release', {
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

  async removeUserGroupMembersInit(request: T.RemoveUserGroupMembersRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId/members', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'DELETE',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async removeUserGroupMembersComplete(
    request: T.RemoveUserGroupMembersRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.RemoveUserGroupMembersResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId/members', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'DELETE',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async resendRegistrationCode(request: T.ResendRegistrationCodeRequest): Promise<T.ResendRegistrationCodeResponse> {
    const path = buildPathAndQuery('/auth/registration/code', {
      path: request ?? {},
      query: {},
    })

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async sendLoginCode(request: T.SendLoginCodeRequest): Promise<T.SendLoginCodeResponse> {
    const path = buildPathAndQuery('/auth/login/code', {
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

  async sendRecoveryCode(request: T.SendRecoveryCodeRequest): Promise<T.SendRecoveryCodeResponse> {
    const path = buildPathAndQuery('/auth/recover/user/code', {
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

  async socialLogin(request: T.SocialLoginRequest): Promise<T.SocialLoginResponse> {
    const path = buildPathAndQuery('/auth/login/social', {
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

  async ssoLogin(request: T.SsoLoginRequest): Promise<T.SsoLoginResponse> {
    const path = buildPathAndQuery('/auth/login/sso', {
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

  async ssoLoginInit(request: T.SsoLoginInitRequest): Promise<T.SsoLoginInitResponse> {
    const path = buildPathAndQuery('/auth/login/sso/init', {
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

  async updatePersonalAccessTokenInit(request: T.UpdatePersonalAccessTokenRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async updatePersonalAccessTokenComplete(
    request: T.UpdatePersonalAccessTokenRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.UpdatePersonalAccessTokenResponse> {
    const path = buildPathAndQuery('/auth/pats/:tokenId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async updateServiceAccountInit(request: T.UpdateServiceAccountRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async updateServiceAccountComplete(
    request: T.UpdateServiceAccountRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.UpdateServiceAccountResponse> {
    const path = buildPathAndQuery('/auth/service-accounts/:serviceAccountId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async updateUserInit(request: T.UpdateUserRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/users/:userId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async updateUserComplete(
    request: T.UpdateUserRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.UpdateUserResponse> {
    const path = buildPathAndQuery('/auth/users/:userId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }

  async updateUserGroupInit(request: T.UpdateUserGroupRequest): Promise<UserActionChallengeResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId', {
      path: request ?? {},
      query: {},
    })
    const userActionHttpPath = new URL(path, 'https://dfns.invalid').pathname

    const challenge = await BaseAuthApi.createUserActionChallenge(
      {
        userActionHttpMethod: 'PUT',
        userActionHttpPath,
        userActionPayload: JSON.stringify(request.body),
      },
      this.apiOptions
    )

    return challenge
  }

  async updateUserGroupComplete(
    request: T.UpdateUserGroupRequest,
    signedChallenge: SignUserActionChallengeRequest
  ): Promise<T.UpdateUserGroupResponse> {
    const path = buildPathAndQuery('/auth/user-groups/:userGroupId', {
      path: request ?? {},
      query: {},
    })

    const { userAction } = await BaseAuthApi.signUserActionChallenge(
      signedChallenge,
      this.apiOptions
    )

    const response = await simpleFetch(path, {
      method: 'PUT',
      body: request.body,
      headers: { 'x-dfns-useraction': userAction },
      apiOptions: this.apiOptions,
    })

    return response.json()
  }
}
