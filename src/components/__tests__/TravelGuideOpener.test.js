// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TravelGuideOpener from '../TravelGuideOpener.vue'

const guide = {
  title: 'Ecuador',
  eyebrow: 'Travel Guide',
  image: 'https://example.com/ecuador.jpg',
  imageAlt: 'Quito at dusk',
  description: '<p>Four worlds in one country.</p>',
}

describe('TravelGuideOpener', () => {
  it('renders eyebrow, display h1, image and excerpt', () => {
    const wrapper = mount(TravelGuideOpener, { props: guide })

    const h1 = wrapper.get('h1')
    expect(h1.text()).toBe('Ecuador')
    expect(h1.classes()).toContain('type-display-1')
    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe('Travel Guide')

    const img = wrapper.get('img')
    expect(img.attributes('alt')).toBe('Quito at dusk')
    expect(img.attributes('width')).toBe('1360')
    expect(img.attributes('height')).toBe('765')

    expect(wrapper.get('[data-part="excerpt"] .type-body-3').text()).toBe(
      'Four worlds in one country.',
    )
  })

  it('shows the partner lockup only for partner guides', () => {
    const plain = mount(TravelGuideOpener, { props: guide })
    expect(plain.find('[data-part="lockup"]').exists()).toBe(false)

    const partner = mount(TravelGuideOpener, {
      props: { ...guide, partnerName: 'Partner Name' },
    })
    const lockup = partner.get('[data-part="lockup"]')
    expect(lockup.text().replace(/\s+/g, ' ')).toBe('RANGE x Partner Name')
    expect(lockup.findAll('br')).toHaveLength(2)
  })

  it('omits optional parts when empty', () => {
    const wrapper = mount(TravelGuideOpener, { props: { title: 'Peru' } })
    expect(wrapper.find('[data-part="eyebrow"]').exists()).toBe(false)
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('[data-part="excerpt"]').exists()).toBe(false)
  })
})
