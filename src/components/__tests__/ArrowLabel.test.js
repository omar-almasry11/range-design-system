import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ArrowLabel from '../ArrowLabel.vue'

describe('ArrowLabel', () => {
  it('renders a small inline label with a hidden arrow and no link', () => {
    const wrapper = mount(ArrowLabel, { props: { text: 'View this offer' } })

    expect(wrapper.element.tagName).toBe('SPAN')
    expect(wrapper.classes()).toContain('gap-sp-xs')
    expect(wrapper.get('[data-part="text"]').text()).toBe('View this offer')
    expect(wrapper.get('svg').attributes('aria-hidden')).toBe('true')
    expect(wrapper.find('a').exists()).toBe(false)
  })

  it('renders the text as a heading at the large size', () => {
    const wrapper = mount(ArrowLabel, {
      props: { text: 'Planning a trip?', size: 'lg', as: 'h2' },
    })

    // A heading can't sit in a span, so the wrapper becomes a div.
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.classes()).toContain('gap-sp-m')
    // The heading holds only the text, not the arrow.
    expect(wrapper.get('h2').text()).toBe('Planning a trip?')
    expect(wrapper.get('h2').find('svg').exists()).toBe(false)
  })

  it('lets the slot replace the text', () => {
    const wrapper = mount(ArrowLabel, {
      props: { text: 'ignored' },
      slots: { default: '<em>Custom</em>' },
    })
    expect(wrapper.get('[data-part="text"]').html()).toContain(
      '<em>Custom</em>',
    )
  })

  it('has a medium size for "View …" links', () => {
    const wrapper = mount(ArrowLabel, {
      props: { text: 'View ship', size: 'md' },
    })
    expect(wrapper.classes()).toContain('gap-sp-sm')
    expect(wrapper.element.tagName).toBe('SPAN')
  })
})
