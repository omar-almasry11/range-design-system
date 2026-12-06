import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchEmptyState from '../SearchEmptyState.vue'

describe('SearchEmptyState', () => {
  it('echoes the search and suggests what to try', () => {
    const wrapper = mount(SearchEmptyState, { props: { query: 'Atlantis', visible: true } })

    expect(wrapper.text()).toContain('No results for “Atlantis”')
    expect(wrapper.text()).toContain('Try a different search, or check for typos.')
  })

  it('trims the query it shows', () => {
    const wrapper = mount(SearchEmptyState, { props: { query: '  Atlantis ', visible: true } })

    expect(wrapper.text()).toContain('“Atlantis”')
  })

  // Screen readers announce changes inside a live region that already exists;
  // a region inserted along with its text is often missed.
  it('keeps an empty status region in the page while hidden', async () => {
    const wrapper = mount(SearchEmptyState, { props: { query: 'Atlantis', visible: false } })

    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.text()).toBe('')

    await wrapper.setProps({ visible: true })
    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.text()).toContain('No results')
  })
})
