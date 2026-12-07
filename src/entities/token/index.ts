// Public API of the token entity

export { defaultDocument } from './model/defaultDocument'

export { isTokenError, tokenError } from './lib/errors'
export type { TokenError } from './lib/errors'

export { normalizeName, toCssVarName } from './lib/normalizeName'
export { resolveAliases } from './lib/resolveAliases'
export { tokensToCssVars } from './lib/tokensToCssVars'

export type {
  AliasRef,
  ColorValue,
  ContrastContext,
  ContrastPair,
  CssVarName,
  DimensionValue,
  FontFamilyValue,
  FontWeightValue,
  ResolvedToken,
  ShadowLayer,
  ShadowValue,
  ThemeId,
  Token,
  TokenDocument,
  TokenErrorCode,
  TokenId,
  TokenType,
  TokenValue,
  TokenValueRef,
} from './model/types'
