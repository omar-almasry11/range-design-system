import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HeroExcerpt from '../HeroExcerpt.vue'

const html = '<p>Long lunches under the palms.</p>'

describe('HeroExcerpt', () => {
  it('renders the rich text inside a div, not a p', () => {
    const wrapper = mount(HeroExcerpt, { props: { html } })
    const body = wrapper.get('[data-part="body"]')

    expect(body.element.tagName).toBe('DIV')
    expect(body.html()).toContain(html)
  })

  it('defaults to the standard variant with the Body 3 / Body 2 classes', () => {
    const wrapper = mount(HeroExcerpt, { props: { html } })

    expect(wrapper.get('[data-part="body"]').classes()).toEqual(
      expect.arrayContaining(['type-body-3', 'scr-1024:type-body-2']),
    )
  })

  it('drops the global type classes for the lead variant', () => {
    const wrapper = mount(HeroExcerpt, { props: { html, variant: 'lead' } })

    const classes = wrapper.get('[data-part="body"]').classes()
    expect(classes).toContain('type-subtitle-3')
    expect(classes).not.toContain('type-body-3')
  })

  it('renders nothing without content', () => {
    const wrapper = mount(HeroExcerpt)
    expect(wrapper.find('div').exists()).toBe(false)
  })
})
