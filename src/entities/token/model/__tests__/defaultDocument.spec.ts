import { describe, expect, it } from 'vitest'

import { normalizeName } from '../../lib/normalizeName'
import { defaultDocument } from '../defaultDocument'

const tokensById = new Map(defaultDocument.tokens.map((token) => [token.id, token]))

const aliasTokenIds = (): string[] =>
  defaultDocument.tokens.flatMap((token) =>
    token.value.kind === 'alias' ? [token.value.tokenId] : [],
  )

describe('defaultDocument', () => {
  it('contains 33 tokens', () => {
    expect(defaultDocument.tokens).toHaveLength(33)
  })

  it('declares the light theme', () => {
    expect(defaultDocument.schemaVersion).toBe(1)
    expect(defaultDocument.themes).toContain('light')
  })

  it('has unique names and unique ids', () => {
    const names = defaultDocument.tokens.map((token) => token.name)
    const ids = defaultDocument.tokens.map((token) => token.id)

    expect(new Set(names).size).toBe(names.length)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has names that pass normalization test', () => {
    for (const token of defaultDocument.tokens) {
      expect(() => normalizeName(token.name)).not.toThrow()
    }
  })

  it('points every alias at an existing token', () => {
    const targets = aliasTokenIds()

    expect(targets).toHaveLength(8)

    for (const targetId of targets) {
      expect(tokensById.has(targetId)).toBe(true)
    }
  })

  it('aliases concrete values only, never other aliases', () => {
    for (const targetId of aliasTokenIds()) {
      const target = tokensById.get(targetId)

      expect(target).toBeDefined()
      expect(target?.value.kind).not.toBe('alias')
    }
  })

  it('stores three shadows as multi-layer values', () => {
    const shadows = defaultDocument.tokens.filter((token) => token.type === 'shadow')

    expect(shadows).toHaveLength(3)

    for (const token of shadows) {
      const layers = token.value.kind === 'shadow' ? token.value.layers : []

      expect(layers.length).toBeGreaterThan(0)
    }
  })

  it('keeps the pill border-radius', () => {
    const radius = tokensById.get('tok_radius_full')

    expect(radius?.value).toEqual({ kind: 'dimension', value: 999, unit: 'px' })
  })

  it('has four contrast pairs pointing to existing tokens', () => {
    expect(defaultDocument.contrastPairs).toHaveLength(4)

    for (const pair of defaultDocument.contrastPairs) {
      expect(tokensById.has(pair.foregroundTokenId)).toBe(true)
      expect(tokensById.has(pair.backgroundTokenId)).toBe(true)
    }
  })
})
