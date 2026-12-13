import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import TokenTree from '../TokenTree.vue'

describe('TokenTree collapse', () => {
  it('hides the rows of a group after one click on its toggle', async () => {
    const wrapper = mount(TokenTree, { props: { selectedId: null } })
    expect(wrapper.findAll('li')).toHaveLength(33)

    await wrapper.find('.tree-group-header button').trigger('click')
    expect(wrapper.findAll('li')).toHaveLength(16)
  })

  it('restores the rows after a second click', async () => {
    const wrapper = mount(TokenTree, { props: { selectedId: null } })
    const toggle = wrapper.find('.tree-group-header button')

    await toggle.trigger('click')
    await toggle.trigger('click')

    expect(wrapper.findAll('li')).toHaveLength(33)
  })
})
