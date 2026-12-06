import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import EditorialQuote from '../EditorialQuote.vue'

const text = '<p>The best journeys change how you see home.</p>'

describe('EditorialQuote', () => {
  it('defaults to a pull quote in a blockquote with an attribution', () => {
    const wrapper = mount(EditorialQuote, {
      props: { text, attribution: 'By Range Travel' },
    })
    expect(wrapper.element.tagName).toBe('FIGURE')
    expect(wrapper.classes()).toContain('gap-sp-l')
    const quote = wrapper.get('blockquote')
    expect(quote.classes()).toEqual(
      expect.arrayContaining(['type-body-1', 'italic']),
    )
    expect(quote.get('p').text()).toBe(
      'The best journeys change how you see home.',
    )
    expect(wrapper.get('figcaption').text()).toBe('By Range Travel')
  })

  it('renders the statement as a div, not a blockquote', () => {
    const wrapper = mount(EditorialQuote, {
      props: { text, variant: 'statement' },
    })
    expect(wrapper.classes()).toContain('bg-primary')
    expect(wrapper.find('blockquote').exists()).toBe(false)
    expect(wrapper.get('[data-part="text"]').element.tagName).toBe('DIV')
    expect(wrapper.find('figcaption').exists()).toBe(false)
  })

  it('uses Heading 1 for inline content breaks', () => {
    const wrapper = mount(EditorialQuote, {
      props: { text, variant: 'inline' },
    })
    expect(wrapper.classes()).toContain('bg-white')
    expect(wrapper.get('blockquote').classes()).toContain('type-heading-1')
  })
})
