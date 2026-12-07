import { describe, it, expect } from 'vitest'

import { isTokenError } from '../errors'
import { normalizeName, toCssVarName } from '../normalizeName'

/**
 * Runs the callback and returns anything it throws
 * Fails the test if nothing was thrown
 */
const captureThrown = (callback: () => unknown): unknown => {
  try {
    callback()
  } catch (error) {
    return error
  }

  throw new Error('Expected the callback to throw')
}

describe('normalizeName', () => {
  it('replaces dots with dashes', () => {
    expect(normalizeName('bg.primary')).toBe('bg-primary')
  })

  it('keeps numbers', () => {
    expect(normalizeName('brand.500')).toBe('brand-500')
  })

  it('trims and turns strings lowercase', () => {
    expect(normalizeName('   BRand.500   ')).toBe('brand-500')
  })

  it('collapses repeated dashes', () => {
    expect(normalizeName('bg..primary')).toBe('bg-primary')
    expect(normalizeName('bg---primary')).toBe('bg-primary')
  })

  it('removes dashes on the edges', () => {
    expect(normalizeName('-bg-primary-')).toBe('bg-primary')
  })

  it('is idempotent', () => {
    expect(normalizeName(normalizeName('BG.Primary'))).toBe('bg-primary')
  })

  it.each(['', '   ', '.', '6px', 'bg_primary', 'bg primary', 'bg/primary', 'ПРИВЕТ'])(
    'rejects %j',
    (input) => {
      expect(() => normalizeName(input)).toThrow(/as a token name/)
    },
  )

  it('reports the INVALID_TOKEN_NAME code', () => {
    const error = captureThrown(() => normalizeName('65dsfs'))

    expect(isTokenError(error)).toBe(true)
    expect(error).toMatchObject({ code: 'INVALID_TOKEN_NAME' })
    expect(String(error)).toContain('65dsfs')
  })
})

describe('toCssVarName', () => {
  it('prefixes the normalized name', () => {
    expect(toCssVarName('bg.primary')).toBe('--p-bg-primary')
    expect(toCssVarName('brand.500')).toBe('--p-brand-500')
  })
})
