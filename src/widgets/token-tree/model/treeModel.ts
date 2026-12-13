import { defaultDocument, resolveAliases } from '@entities/token'
import type { Token, TokenValue } from '@entities/token'
import { TOKEN_GROUPS } from './groups'
import type { GroupMark } from './groups'

export type RowVisual =
  | { kind: 'color'; hex: string }
  | { kind: 'text'; value: string }
  | { kind: 'spacing'; width: number }
  | { kind: 'radius'; radius: number }
  | { kind: 'shadow'; tone: 'sm' | 'md' | 'lg' }

export interface TreeRow {
  id: string
  name: string
  isSemantic: boolean
  meta: string
  visual: RowVisual
}

export interface TreeGroup {
  id: string
  title: string
  mark: GroupMark
  rows: TreeRow[]
}

/**
 * Formats value of token into a propper string value
 * @param token
 * @param value
 */
const formatValueMeta = (token: Token, value: TokenValue): string => {
  switch (value.kind) {
    case 'color':
      return value.hex.toUpperCase()
    case 'dimension':
      return `${value.value}${value.unit}`
    case 'fontFamily':
      return value.family
    case 'fontWeight':
      return String(value.weight)
    case 'shadow':
      return token.description ?? 'shadow'
  }
}

/**
 *
 * @param token
 * @param value
 * @returns
 */
const buildVisual = (token: Token, value: TokenValue): RowVisual => {
  switch (value.kind) {
    case 'color':
      return { kind: 'color', hex: value.hex }
    case 'dimension':
      if (token.name.startsWith('space.')) {
        return { kind: 'spacing', width: value.value }
      }
      if (token.name.startsWith('radius.')) {
        return { kind: 'radius', radius: Math.min(value.value, 6.5) }
      }

      return { kind: 'text', value: 'Aa' }
    case 'fontFamily':
      return { kind: 'text', value: 'Aa' }
    case 'fontWeight':
      return { kind: 'text', value: String(value.weight) }
    case 'shadow':
      return {
        kind: 'shadow',
        tone: token.name.endsWith('.sm') ? 'sm' : token.name.endsWith('.lg') ? 'lg' : 'md',
      }
  }
}

export const buildTree = (): TreeGroup[] => {
  const resolved = resolveAliases(defaultDocument)
  const nameById = new Map(defaultDocument.tokens.map((token) => [token.id, token.name]))

  const rows: TreeRow[] = defaultDocument.tokens.map((token) => {
    const value = resolved.get(token.id)?.value

    if (!value) {
      throw new Error(`Token "${token.name}" was not resolved`)
    }

    const isSemantic = token.value.kind === 'alias'
    const targetName = token.value.kind === 'alias' ? nameById.get(token.value.tokenId) : undefined

    return {
      id: token.id,
      name: token.name,
      isSemantic,
      meta: isSemantic ? `→ ${targetName ?? '?'}` : formatValueMeta(token, value),
      visual: buildVisual(token, value),
    }
  })

  return TOKEN_GROUPS.map((group) => ({
    id: group.id,
    title: group.title,
    mark: group.mark,
    rows: rows.filter((row) => group.matches(row.name)),
  }))
}
