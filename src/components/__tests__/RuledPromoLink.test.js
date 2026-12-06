import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RuledPromoLink from '../RuledPromoLink.vue'
import ArrowLabel from '../ArrowLabel.vue'

describe('RuledPromoLink', () => {
  it('renders one link around the image, headline and arrow', () => {
    const wrapper = mount(RuledPromoLink, {
      props: {
        title: 'Sign up for travel inspiration',
        href: '/newsletter',
        image: 'https://example.com/thumb.jpg',
        imageAlt: 'Thumbnail',
      },
    })

    const links = wrapper.findAll('a')
    expect(links).toHaveLength(1)
    expect(links[0].attributes('href')).toBe('/newsletter')
    expect(wrapper.get('h3').text()).toBe('Sign up for travel inspiration')
    expect(wrapper.get('img').attributes('alt')).toBe('Thumbnail')
  })

  it('omits the thumbnail without an image and honours headingLevel', () => {
    const wrapper = mount(RuledPromoLink, {
      props: { title: 'Read more', headingLevel: 'h2' },
    })

    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.get('h2').text()).toBe('Read more')
    expect(wrapper.get('a').attributes('href')).toBe('#')
  })

  it('ctaText variant: eyebrow, title, and the text beside a smaller arrow', () => {
    const wrapper = mount(RuledPromoLink, {
      props: {
        title: 'Princess Cruises',
        href: '/cruise-line/princess-cruises',
        eyebrow: 'Cruise line',
        ctaText: 'View cruise line',
        headingLevel: 'h2',
      },
    })

    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe('Cruise line')
    expect(wrapper.get('h2').text()).toBe('Princess Cruises')
    const cta = wrapper.get('[data-part="cta"]')
    // The medium ArrowLabel.
    expect(cta.classes()).toContain('gap-sp-sm')
    expect(cta.get('[data-part="text"]').text()).toBe('View cruise line')
    // The title is a plain heading here; the only arrow is the "View" one.
    expect(wrapper.findAllComponents(ArrowLabel)).toHaveLength(1)
    expect(wrapper.findAll('a')).toHaveLength(1)
  })

  it('arrow variant keeps the arrow and has no eyebrow by default', () => {
    const wrapper = mount(RuledPromoLink, { props: { title: 'Read more' } })
    expect(wrapper.findComponent(ArrowLabel).exists()).toBe(true)
    expect(wrapper.find('[data-part="eyebrow"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="cta"]').exists()).toBe(false)
  })
})
