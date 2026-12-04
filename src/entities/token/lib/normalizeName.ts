import type { CssVarName } from '../model/types'
import { tokenError } from './errors'

/**
 * After normalization name should be: lowercase, latin letters, digits and dashes, starts with a letter
 */
const NAME_PATTERN = /^[a-z][a-z0-9-]*$/

/**
 * Changes given token name to a canonical form
 * @param name
 * @throws TokenError with code INVALID_TOKEN_NAME if the name can't be used
 */
export const normalizeName = (name: string): string => {
  const normalized = name
    .trim()
    .toLowerCase()
    .replaceAll('.', '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')

  if (!NAME_PATTERN.test(normalized)) {
    throw tokenError('INVALID_TOKEN_NAME', `Can't use ${name} as a token name`)
  }

  return normalized
}

/**
 * CSS variable name for a token
 * @param name
 */
export const toCssVarName = (name: string): CssVarName => {
  return `--p-${normalizeName(name)}`
}
