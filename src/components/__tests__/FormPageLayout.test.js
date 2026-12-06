import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FormPageLayout from '../FormPageLayout.vue'

describe('FormPageLayout', () => {
  it('renders title, HTML description, form slot and image', () => {
    const wrapper = mount(FormPageLayout, {
      props: {
        title: 'Contact us',
        descriptionHtml: '<p>Write to us.</p>',
        image: 'https://example.com/hero.jpg',
        imageAlt: 'Market stall',
      },
      slots: { default: '<form class="the-form"></form>' },
    })

    // Split by default: intro and form share a row from 1024px.
    expect(wrapper.get('[data-part="form"]').classes()).toContain(
      'scr-1024:flex-1',
    )
    expect(wrapper.get('h1').text()).toBe('Contact us')
    expect(wrapper.get('[data-part="description"] p').text()).toBe(
      'Write to us.',
    )
    expect(wrapper.find('[data-part="form"] .the-form').exists()).toBe(true)
    expect(wrapper.get('img').attributes('alt')).toBe('Market stall')
  })

  it('supports the stacked layout and an h2 title without an image', () => {
    const wrapper = mount(FormPageLayout, {
      props: { title: 'Newsletter', titleTag: 'h2', layout: 'stacked' },
    })

    expect(wrapper.get('[data-part="form"]').classes()).not.toContain(
      'scr-1024:flex-1',
    )
    expect(wrapper.get('h2').text()).toBe('Newsletter')
    expect(wrapper.find('img').exists()).toBe(false)
  })
})
