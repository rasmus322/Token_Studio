import { describe, expect, it } from 'vitest'

import { buildTree } from '../treeModel'

const groups = buildTree()
const rows = groups.flatMap((group) => group.rows)

describe('buildTree', () => {
  it('splits 33 tokens into five groups', () => {
    expect(groups.map((group) => group.title)).toEqual([
      'Colors',
      'Typography',
      'Spacing',
      'Radius',
      'Shadows',
    ])
    expect(groups.map((group) => group.rows.length)).toEqual([17, 5, 5, 3, 3])
  })

  it('assigns every token exactly once', () => {
    expect(rows).toHaveLength(33)
    expect(new Set(rows.map((row) => row.id)).size).toBe(33)
  })

  it('marks semantic tokens and shows their target', () => {
    const primary = rows.find((row) => row.name === 'bg.primary')

    expect(primary?.isSemantic).toBe(true)
    expect(primary?.meta).toBe('→ brand.500')
    expect(primary?.visual).toEqual({ kind: 'color', hex: '#4f46e5' })
  })

  it('shows the hex of a primitive color', () => {
    const brand = rows.find((row) => row.name === 'brand.500')

    expect(brand?.isSemantic).toBe(false)
    expect(brand?.meta).toBe('#4F46E5')
  })

  it('shows dimensions with their unit', () => {
    const space = rows.find((row) => row.name === 'space.3')

    expect(space?.meta).toBe('12px')
    expect(space?.visual).toEqual({ kind: 'spacing', width: 12 })
  })

  it('caps the pill radius so the swatch stays square', () => {
    expect(rows.find((row) => row.name === 'radius.full')?.visual).toEqual({
      kind: 'radius',
      radius: 6.5,
    })
  })

  it('uses the token description for shadows', () => {
    expect(rows.find((row) => row.name === 'shadow.md')?.meta).toBe('raised')
    expect(rows.find((row) => row.name === 'shadow.md')?.visual).toEqual({
      kind: 'shadow',
      tone: 'md',
    })
  })
})
