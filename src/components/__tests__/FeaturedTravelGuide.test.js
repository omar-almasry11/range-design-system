import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Book from '../Book.vue'
import FeaturedTravelGuide from '../FeaturedTravelGuide.vue'
import CtaButton from '../CtaButton.vue'
import ImageCard from '../ImageCard.vue'
import RuledPromoLink from '../RuledPromoLink.vue'

const guide = {
  name: 'London',
  href: '/travel-guides/london',
  image: 'https://assets.travel-media.co/image/upload/london.jpg',
}

describe('FeaturedTravelGuide', () => {
  it('spotlight: shows the copy, the guide as a portrait image card and two actions', () => {
    const wrapper = mount(FeaturedTravelGuide, { props: { guide } })

    expect(wrapper.find('[data-part="eyebrow"]').text()).toBe(
      'Range Travel Guides',
    )
    expect(wrapper.find('h2[data-part="title"]').text()).toBe(
      'Planning a trip to London?',
    )

    const card = wrapper.findComponent(ImageCard)
    expect(card.props()).toMatchObject({
      variant: 'portrait',
      eyebrow: 'Travel Guide',
      title: 'London',
      href: '/travel-guides/london',
      image: guide.image,
      headingLevel: 'h3',
    })
    expect(wrapper.findComponent(Book).exists()).toBe(false)

    const buttons = wrapper.findAllComponents(CtaButton)
    expect(buttons).toHaveLength(2)
    expect(buttons[0].props()).toMatchObject({
      href: '/travel-guides/london',
      inverted: true,
    })
    expect(buttons[0].text()).toBe('View London guide')
    expect(buttons[1].props()).toMatchObject({
      href: '/travel-guides',
      secondary: true,
      inverted: true,
    })
    expect(buttons[1].text()).toBe('View all guides')
  })

  it('spotlight: uses the given copy over the defaults', () => {
    const wrapper = mount(FeaturedTravelGuide, {
      props: {
        guide,
        title: 'Heading to <em>London</em>?',
        ctaText: 'Read the guide',
        headingLevel: 'h3',
      },
    })

    expect(wrapper.find('h3[data-part="title"]').html()).toContain(
      '<em>London</em>',
    )
    expect(wrapper.findComponent(ImageCard).props('headingLevel')).toBe('h4')
    expect(wrapper.findAllComponents(CtaButton)[0].text()).toBe(
      'Read the guide',
    )
  })

  it('spotlight: hides the all-guides button without a link', () => {
    const wrapper = mount(FeaturedTravelGuide, {
      props: { guide, allGuidesHref: '' },
    })
    expect(wrapper.findAllComponents(CtaButton)).toHaveLength(1)
  })

  it('compact: renders the guide as a RuledPromoLink row', () => {
    const wrapper = mount(FeaturedTravelGuide, {
      props: { guide, variant: 'compact' },
    })

    expect(wrapper.findComponent(ImageCard).exists()).toBe(false)
    expect(wrapper.findComponent(RuledPromoLink).props()).toMatchObject({
      title: 'London Travel Guide',
      href: '/travel-guides/london',
      image: guide.image,
    })
    expect(wrapper.find('[data-part="image"]').exists()).toBe(true)
  })
})
