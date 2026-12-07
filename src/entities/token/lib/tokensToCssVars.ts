import type {
  CssVarName,
  DimensionValue,
  ShadowValue,
  ThemeId,
  TokenDocument,
  TokenValue,
} from '../model/types'

import { formatColor } from '@shared/lib/color'

import { toCssVarName } from './normalizeName'
import { resolveAliases } from './resolveAliases'

const formatDimension = (value: DimensionValue): string => {
  return `${value.value}${value.unit}`
}

const formatShadow = (value: ShadowValue): string => {
  return value.layers
    .map((layer) => {
      const geometry = [layer.offsetX, layer.offsetY, layer.blur, layer.spread]
        .map(formatDimension)
        .join(' ')

      return `${geometry} ${formatColor(layer.color)}`
    })
    .join(', ')
}

const formatValue = (value: TokenValue): string => {
  switch (value.kind) {
    case 'color':
      return formatColor(value)
    case 'dimension':
      return formatDimension(value)
    case 'fontFamily':
      return value.family
    case 'fontWeight':
      return String(value.weight)
    case 'shadow':
      return formatShadow(value)
  }
}

/**
 * Builds the CSS custom properties for one theme.
 * Aliases are resolved first, so every declaration has a concrete value
 * @param document
 * @param theme
 */
export const tokensToCssVars = (
  document: TokenDocument,
  theme: ThemeId = 'light',
): Record<CssVarName, string> => {
  const resolved = resolveAliases(document, theme)
  const entries = [...resolved.values()].map(
    (token) => [toCssVarName(token.name), formatValue(token.value)] as const,
  )

  entries.sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))

  const declarations: Record<CssVarName, string> = {}

  for (const [name, value] of entries) {
    declarations[name] = value
  }

  return declarations
}
