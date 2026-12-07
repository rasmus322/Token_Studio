import { describe, expect, it } from 'vitest'

import { defaultDocument } from '../../model/defaultDocument'
import type { Token, TokenDocument } from '../../model/types'
import { tokensToCssVars } from '../tokensToCssVars'

const makeDocument = (tokens: Token[]): TokenDocument => ({
  schemaVersion: 1,
  tokens,
  themes: ['light', 'dark'],
  contrastPairs: [],
})

describe('tokensToCssVars', () => {
  it('matches the snapshot of the preset document', () => {
    expect(tokensToCssVars(defaultDocument)).toMatchSnapshot()
  })

  it('produces one declaration per token', () => {
    expect(Object.keys(tokensToCssVars(defaultDocument))).toHaveLength(33)
  })

  it('sorts keys by code unit', () => {
    const keys = Object.keys(tokensToCssVars(defaultDocument))

    expect(keys).toEqual([...keys].sort())
  })

  it('gives every declaration a prefix --p-', () => {
    for (const name of Object.keys(tokensToCssVars(defaultDocument))) {
      expect(name.startsWith('--p-')).toBe(true)
    }
  })

  it('emits the resolved literal for an alias', () => {
    expect(tokensToCssVars(defaultDocument)['--p-bg-primary']).toBe('#4f46e5')
  })

  it('formats a shadow as comma separated layers', () => {
    expect(tokensToCssVars(defaultDocument)['--p-shadow-sm']).toBe(
      '0px 1px 3px 0px rgba(15, 23, 42, 0.08), 0px 1px 2px 0px rgba(15, 23, 42, 0.04)',
    )
  })

  it('formats dimensions with their unit', () => {
    const vars = tokensToCssVars(defaultDocument)

    expect(vars['--p-space-3']).toBe('12px')
    expect(vars['--p-radius-full']).toBe('999px')
    expect(vars['--p-size-base']).toBe('14px')
  })

  it('formats a font family as it is', () => {
    expect(tokensToCssVars(defaultDocument)['--p-family-sans']).toBe('Inter')
  })

  it('formats a font weight as a number', () => {
    const document = makeDocument([
      {
        id: 'tok_weight',
        name: 'weight.semibold',
        type: 'fontWeight',
        value: { kind: 'fontWeight', weight: 600 },
      },
    ])

    expect(tokensToCssVars(document)).toEqual({ '--p-weight-semibold': '600' })
  })

  it('gives the same output for both themes until overrides exist', () => {
    expect(tokensToCssVars(defaultDocument, 'dark')).toEqual(
      tokensToCssVars(defaultDocument, 'light'),
    )
  })
})
