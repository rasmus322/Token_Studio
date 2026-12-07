import type {
  AliasRef,
  ResolvedToken,
  ThemeId,
  Token,
  TokenDocument,
  TokenId,
  TokenValue,
  TokenValueRef,
} from '../model/types'

import { tokenError } from './errors'

/**
 * If theme should override - it overrides when present,
 * otherwise it gives base value.
 */
const effectiveRef = (token: Token, theme: ThemeId): TokenValueRef => {
  return token.themeOverrides?.[theme] ?? token.value
}

/**
 * Follows one alias to the concrete value of its target in the same theme.
 * Alias chains are permitted: a target that is itself an alias is an error.
 * @param source
 * @param ref
 * @param tokensById
 * @param theme
 * @throws TokenError `MISSING_ALIAS_TARGET` when the target id is unknown
 * @throws TokenError `ALIAS_TO_ALIAS` when the target is an alias itself
 */
const followAlias = (
  source: Token,
  ref: AliasRef,
  tokensById: Map<TokenId, Token>,
  theme: ThemeId,
): TokenValue => {
  const target = tokensById.get(ref.tokenId)

  if (!target) {
    throw tokenError(
      'MISSING_ALIAS_TARGET',
      `Token "${source.name}" points at unknown token "${ref.tokenId}"`,
    )
  }

  const targetRef = effectiveRef(target, theme)

  if (targetRef.kind === 'alias') {
    throw tokenError(
      'ALIAS_TO_ALIAS',
      `Token "${source.name}" points at "${target.name}", which is itself an alias`,
    )
  }

  return targetRef
}

/**
 * Resolves aliases for every token in the document.
 * Returns a map keyed by token id where each value is concrete: no `alias` left.
 * @param document
 * @param theme
 */
export const resolveAliases = (
  document: TokenDocument,
  theme: ThemeId = 'light',
): Map<TokenId, ResolvedToken> => {
  const tokensById = new Map(document.tokens.map((token) => [token.id, token]))
  const resolved = new Map<TokenId, ResolvedToken>()

  for (const token of document.tokens) {
    const ref = effectiveRef(token, theme)

    resolved.set(token.id, {
      id: token.id,
      name: token.name,
      type: token.type,
      value: ref.kind === 'alias' ? followAlias(token, ref, tokensById, theme) : ref,
    })
  }

  return resolved
}
