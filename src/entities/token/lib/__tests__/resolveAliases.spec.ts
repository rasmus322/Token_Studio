import { describe, expect, it } from 'vitest'

import { defaultDocument } from '../../model/defaultDocument'
import type { Token, TokenDocument } from '../../model/types'
import { isTokenError } from '../errors'
import { resolveAliases } from '../resolveAliases'

/**
 * Runs the callback and returns whatever it threw.
 * Fails the test if nothing was thrown.
 */
const captureThrown = (callback: () => unknown): unknown => {
  try {
    callback()
  } catch (error) {
    return error
  }

  throw new Error('Expected the callback to throw')
}

const makeDocument = (tokens: Token[]): TokenDocument => ({
  schemaVersion: 1,
  tokens,
  themes: ['light', 'dark'],
  contrastPairs: [],
})

describe('resolveAliases', () => {
  it('resolves every token of the preset document', () => {
    expect(resolveAliases(defaultDocument).size).toBe(defaultDocument.tokens.length)
  })

  it('leaves primitive values untouched', () => {
    const brand = resolveAliases(defaultDocument).get('tok_brand_500')

    expect(brand?.value).toEqual({ kind: 'color', hex: '#4f46e5' })
  })

  it('replaces an alias with the value of its target', () => {
    const primary = resolveAliases(defaultDocument).get('tok_bg_primary')

    expect(primary?.value).toEqual({ kind: 'color', hex: '#4f46e5' })
  })

  it('returns no aliases at all', () => {
    for (const token of resolveAliases(defaultDocument).values()) {
      expect(token.value.kind).not.toBe('alias')
    }
  })

  it('keeps id, name and type of the source token', () => {
    const subtle = resolveAliases(defaultDocument).get('tok_text_subtle')

    expect(subtle).toMatchObject({ name: 'text.subtle', type: 'color' })
    expect(subtle?.value).toEqual({ kind: 'color', hex: '#94a3b8' })
  })

  it('defaults to the light theme', () => {
    const explicit = resolveAliases(defaultDocument, 'light')
    const implicit = resolveAliases(defaultDocument)

    expect([...implicit.entries()]).toEqual([...explicit.entries()])
  })

  it('throws MISSING_ALIAS_TARGET when the target does not exist', () => {
    const document = makeDocument([
      {
        id: 'tok_dangling',
        name: 'bg.dangling',
        type: 'color',
        value: { kind: 'alias', tokenId: 'tok_missing' },
      },
    ])

    const error = captureThrown(() => resolveAliases(document))

    expect(isTokenError(error)).toBe(true)
    expect(error).toMatchObject({ code: 'MISSING_ALIAS_TARGET' })
    expect(String(error)).toContain('bg.dangling')
    expect(String(error)).toContain('tok_missing')
  })

  it('throws ALIAS_TO_ALIAS when the target is an alias itself', () => {
    const document = makeDocument([
      {
        id: 'tok_base',
        name: 'brand.500',
        type: 'color',
        value: { kind: 'color', hex: '#4f46e5' },
      },
      {
        id: 'tok_middle',
        name: 'bg.primary',
        type: 'color',
        value: { kind: 'alias', tokenId: 'tok_base' },
      },
      {
        id: 'tok_top',
        name: 'bg.accent',
        type: 'color',
        value: { kind: 'alias', tokenId: 'tok_middle' },
      },
    ])

    const error = captureThrown(() => resolveAliases(document))

    expect(isTokenError(error)).toBe(true)
    expect(error).toMatchObject({ code: 'ALIAS_TO_ALIAS' })
    expect(String(error)).toContain('bg.accent')
    expect(String(error)).toContain('bg.primary')
  })

  it('treats a self-reference as an alias chain', () => {
    const document = makeDocument([
      {
        id: 'tok_loop',
        name: 'bg.loop',
        type: 'color',
        value: { kind: 'alias', tokenId: 'tok_loop' },
      },
    ])

    const error = captureThrown(() => resolveAliases(document))

    expect(error).toMatchObject({ code: 'ALIAS_TO_ALIAS' })
  })

  it('applies the theme override of the alias token', () => {
    const document = makeDocument([
      {
        id: 'tok_b500',
        name: 'brand.500',
        type: 'color',
        value: { kind: 'color', hex: '#4f46e5' },
      },
      {
        id: 'tok_b600',
        name: 'brand.600',
        type: 'color',
        value: { kind: 'color', hex: '#4338ca' },
      },
      {
        id: 'tok_bg_primary',
        name: 'bg.primary',
        type: 'color',
        value: { kind: 'alias', tokenId: 'tok_b500' },
        themeOverrides: { dark: { kind: 'alias', tokenId: 'tok_b600' } },
      },
    ])

    expect(resolveAliases(document, 'light').get('tok_bg_primary')?.value).toEqual({
      kind: 'color',
      hex: '#4f46e5',
    })
    expect(resolveAliases(document, 'dark').get('tok_bg_primary')?.value).toEqual({
      kind: 'color',
      hex: '#4338ca',
    })
  })

  it('applies the theme override of the alias target', () => {
    const document = makeDocument([
      {
        id: 'tok_b500',
        name: 'brand.500',
        type: 'color',
        value: { kind: 'color', hex: '#4f46e5' },
        themeOverrides: { dark: { kind: 'color', hex: '#6366f1' } },
      },
      {
        id: 'tok_bg_primary',
        name: 'bg.primary',
        type: 'color',
        value: { kind: 'alias', tokenId: 'tok_b500' },
      },
    ])

    expect(resolveAliases(document, 'dark').get('tok_bg_primary')?.value).toEqual({
      kind: 'color',
      hex: '#6366f1',
    })
  })
})
