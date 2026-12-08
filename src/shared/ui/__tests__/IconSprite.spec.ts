import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

import IconSprite from '../IconSprite.vue'
import { ICON_NAMES } from '../model/iconNames.ts'

describe('IconSprite', () => {
  it('defines a symbol for every icon name', () => {
    const wrapper = mount(IconSprite)
    const ids = wrapper.findAll('symbol').map((symbol) => symbol.attributes('id') ?? '')

    expect(ids.sort()).toEqual(ICON_NAMES.map((name) => `i-${name}`).sort())
  })
})
