import type { TokenErrorCode } from '../model/types'

export type TokenError = Error & { readonly code: TokenErrorCode }

/**
 * Builds a domain error: a real Error + code
 * @param code
 * @param message
 */
export const tokenError = (code: TokenErrorCode, message: string): TokenError => {
  return Object.assign(new Error(message), { name: 'TokenError', code })
}

/**
 * Narrows an unknown value to a TokenError type
 * @param value
 */
export const isTokenError = (value: unknown): value is TokenError => {
  return value instanceof Error && value.name === 'TokenError' && 'code' in value
}
