import { Buffer } from 'buffer'

import { fromBase64Url, toBase64Url } from './base64'
import { CreateSecretsImportSessionResponse } from '../generated/auth/types'

const SEALED_SECRET_PREFIX = 'sealed-'
const JWE_TYP = 'secret-ingest/v0'
const JWE_ALG = 'ECDH-ES+A256KW'
const JWE_ENC = 'A256GCM'
const CURVE = 'P-256'
const KEY_BITS = 256
const TAG_BYTES = 16

/**
 * Seals a secret for a secrets import session (Create Secrets Import Session), so it is encrypted in transit and only
 * decrypted by the service that consumes it. Returns a JWE in compact serialization, prefixed with `sealed-`.
 *
 * A session is single use: seal all the secrets of one request with the same session, and start a new session for
 * every request.
 */
export const sealSecret = async (session: CreateSecretsImportSessionResponse, secret: string): Promise<string> => {
  const { protectedHeader } = session
  assertSupportedSession(session)

  const receiverKey = await crypto.subtle.importKey(
    'spki',
    new Uint8Array(fromBase64Url(session.publicKey)),
    { name: 'ECDH', namedCurve: CURVE },
    false,
    []
  )

  const senderKey = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: CURVE }, true, ['deriveBits'])
  const { kty, crv, x, y } = await crypto.subtle.exportKey('jwk', senderKey.publicKey)
  const sharedSecret = await crypto.subtle.deriveBits(
    { name: 'ECDH', public: receiverKey },
    senderKey.privateKey,
    KEY_BITS
  )

  const header = { ...protectedHeader, alg: JWE_ALG, enc: JWE_ENC, epk: { kty, crv, x, y } }
  const encodedHeader = toBase64Url(JSON.stringify(header))

  const kek = await crypto.subtle.importKey('raw', await concatKdf(sharedSecret), 'AES-KW', false, ['wrapKey'])
  const cek = await crypto.subtle.generateKey({ name: 'AES-GCM', length: KEY_BITS }, true, ['encrypt'])
  const encryptedKey = await crypto.subtle.wrapKey('raw', cek, kek, 'AES-KW')

  const iv = crypto.getRandomValues(new Uint8Array(12))
  const sealed = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(encodedHeader), tagLength: TAG_BYTES * 8 },
      cek,
      new TextEncoder().encode(secret)
    )
  )
  const ciphertext = sealed.slice(0, -TAG_BYTES)
  const tag = sealed.slice(-TAG_BYTES)

  const parts = [new Uint8Array(encryptedKey), iv, ciphertext, tag]
  const jwe = [encodedHeader, ...parts.map((part) => toBase64Url(Buffer.from(part)))].join('.')

  return `${SEALED_SECRET_PREFIX}${jwe}`
}

const assertSupportedSession = ({ protectedHeader }: CreateSecretsImportSessionResponse) => {
  const { typ, alg, enc } = protectedHeader
  if (typ !== JWE_TYP || alg !== JWE_ALG || enc !== JWE_ENC) {
    const expected = `typ ${JWE_TYP}, alg ${JWE_ALG}, enc ${JWE_ENC}`
    throw new Error(`Unsupported secrets import session: got typ ${typ}, alg ${alg}, enc ${enc}, expected ${expected}`)
  }
}

const concatKdf = async (sharedSecret: ArrayBuffer): Promise<ArrayBuffer> => {
  const algorithmId = new TextEncoder().encode(JWE_ALG)
  const input = concat(
    uint32be(1),
    new Uint8Array(sharedSecret),
    uint32be(algorithmId.length),
    algorithmId,
    uint32be(0),
    uint32be(0),
    uint32be(KEY_BITS)
  )
  return crypto.subtle.digest('SHA-256', input)
}

const uint32be = (value: number): Uint8Array => {
  const bytes = new Uint8Array(4)
  new DataView(bytes.buffer).setUint32(0, value)
  return bytes
}

const concat = (...parts: Uint8Array[]): Uint8Array<ArrayBuffer> => {
  const bytes = new Uint8Array(parts.reduce((size, part) => size + part.length, 0))
  let offset = 0
  for (const part of parts) {
    bytes.set(part, offset)
    offset += part.length
  }
  return bytes
}
