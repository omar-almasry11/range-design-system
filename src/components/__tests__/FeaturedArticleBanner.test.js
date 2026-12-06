import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FeaturedArticleBanner from '../FeaturedArticleBanner.vue'

const magazine = {
  href: 'https://example.com/issue',
  title: 'Range Magazine Volume 12',
  ctaText: 'Read the issue',
  image: 'https://example.com/cover.jpg',
  imageAlt: 'Magazine cover',
}

const story = {
  variant: 'story',
  href: '/stories/packing-light',
  title: 'How to pack light for two weeks',
  authors: ['A. Writer', 'B. Editor'],
  image: 'https://example.com/story.jpg',
}

describe('FeaturedArticleBanner', () => {
  it('renders nothing without a link', () => {
    const wrapper = mount(FeaturedArticleBanner, {
      props: { ...magazine, href: '' },
    })
    expect(wrapper.find('div').exists()).toBe(false)
  })

  it('opens the magazine in a new tab with an inverted CTA', () => {
    const wrapper = mount(FeaturedArticleBanner, { props: magazine })
    const link = wrapper.get('a')

    expect(wrapper.classes()).toContain('text-white')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe('Latest Issue')
    const cta = wrapper.get('[data-part="cta"]')
    expect(cta.text()).toBe('Read the issue')
    expect(cta.attributes('tabindex')).toBe('-1')
    expect(wrapper.attributes('style')).toContain('background-color')
  })

  it('renders the story byline, same-tab link and no CTA', () => {
    const wrapper = mount(FeaturedArticleBanner, { props: story })

    expect(wrapper.get('a').attributes('target')).toBe('_self')
    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe('Tips & Advice')
    expect(wrapper.get('[data-part="byline"]').text()).toBe(
      'By A. Writer and B. Editor',
    )
    expect(wrapper.find('[data-part="cta"]').exists()).toBe(false)
  })

  it('renders the title once, as HTML, at the requested level', () => {
    const wrapper = mount(FeaturedArticleBanner, {
      props: { ...magazine, title: 'Volume&nbsp;12', headingLevel: 'h3' },
    })
    const titles = wrapper.findAll('[data-part="title"]')
    expect(titles).toHaveLength(1)
    expect(titles[0].element.tagName).toBe('H3')
    expect(titles[0].text()).toBe('Volume 12')
  })
})
