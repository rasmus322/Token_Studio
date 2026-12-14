import { describe, expect, it } from 'vitest'
import { defaultDocument } from '@entities/token'
import { PREVIEW_SLOTS } from '../slots'

describe('PREVIEW_SLOTS', () => {
  it('lists only token names that exist in the preset document', () => {
    const names = new Set(defaultDocument.tokens.map((token) => token.name))

    for (const name of Object.values(PREVIEW_SLOTS)) {
      expect(names.has(name), `missing token "${name}"`).toBe(true)
    }
  })
})
