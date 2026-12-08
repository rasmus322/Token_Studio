import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../app/App.vue'
import { APP_NAME, DOCUMENT_NAME } from '@/shared/config/constants.ts'

describe('App', () => {
  it('renders the three panel shell', () => {
    const wrapper = mount(App)
    const workspace = wrapper.find('.workspace')

    expect(workspace.exists()).toBe(true)
    expect(workspace.findAll('aside, main')).toHaveLength(3)
    expect(wrapper.text()).toContain(APP_NAME)
    expect(wrapper.text()).toContain(DOCUMENT_NAME)
    expect(wrapper.find('aside[aria-label="Tokens"]').exists()).toBe(true)
    expect(wrapper.find('main[aria-label="Preview"]').exists()).toBe(true)
    expect(wrapper.find('aside[aria-label="Inspector"]').exists()).toBe(true)
  })
})
