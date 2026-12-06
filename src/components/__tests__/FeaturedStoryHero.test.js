// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FeaturedStoryHero from '../FeaturedStoryHero.vue'

const story = {
  title: 'Three Days in the Andes',
  href: '/stories/three-days-in-the-andes',
  image: 'https://example.com/andes.jpg',
  imageAlt: 'Mountain town',
  category: 'Ecuador',
  description: 'Colonial <em>plazas</em>',
}

describe('FeaturedStoryHero', () => {
  it('renders a linked story with category, title and description', () => {
    const wrapper = mount(FeaturedStoryHero, { props: story })

    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('/stories/three-days-in-the-andes')
    expect(wrapper.get('img').attributes('alt')).toBe('Mountain town')
    expect(wrapper.get('[data-part="category"]').text()).toBe('Ecuador')
    expect(wrapper.get('[data-part="title"]').text()).toBe(
      'Three Days in the Andes',
    )
    expect(wrapper.get('[data-part="description"] em').text()).toBe('plazas')
  })

  it('renders a div, not a link, without an href', () => {
    const wrapper = mount(FeaturedStoryHero, {
      props: { ...story, href: '' },
    })
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.attributes('href')).toBeUndefined()
  })

  it('defaults split to h2 and wide to h3, with per-variant image slots', () => {
    const split = mount(FeaturedStoryHero, { props: story })
    expect(split.classes()).toContain('scr-1024:pt-[7.25rem]')
    expect(split.get('[data-part="title"]').element.tagName).toBe('H2')
    expect(split.get('img').attributes('width')).toBe('1456')
    expect(split.get('img').attributes('height')).toBe('970')
    expect(split.get('img').attributes('loading')).toBe('eager')

    const wide = mount(FeaturedStoryHero, {
      props: { ...story, variant: 'wide' },
    })
    expect(wide.classes()).toContain('max-w-sp-scr-1440')
    expect(wide.get('[data-part="title"]').element.tagName).toBe('H3')
    expect(wide.get('img').attributes('width')).toBe('1360')
    expect(wide.get('img').attributes('sizes')).toBe(
      '(min-width: 1440px) 1360px, 100vw',
    )
  })

  it('lets headingLevel override the variant default', () => {
    const wrapper = mount(FeaturedStoryHero, {
      props: { ...story, headingLevel: 'h3' },
    })
    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H3')
  })

  it('formats the byline and omits it without authors', () => {
    const none = mount(FeaturedStoryHero, { props: story })
    expect(none.find('[data-part="byline"]').exists()).toBe(false)

    const two = mount(FeaturedStoryHero, {
      props: { ...story, authors: ['Range Editors', '', 'Guest Writer'] },
    })
    const byline = two.get('[data-part="byline"]')
    expect(byline.text().replace(/\s+/g, ' ')).toBe(
      'By Range Editors and Guest Writer',
    )
    expect(byline.find('[data-part="joiner"]').exists()).toBe(true)
  })
})
