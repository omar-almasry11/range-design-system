import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DirectoryCard from '../DirectoryCard.vue'
import DirectoryCardPanel from '../DirectoryCardPanel.vue'

const items = [
  { title: 'Northern Light', href: '/ship/northern-light' },
  { title: 'Southern Cross', href: '/ship/southern-cross' },
]

// Currently unused on the site (cruise line and ship profiles moved to
// RuledPromoLink rows); kept as a design-system component.
describe('DirectoryCardPanel', () => {
  it('renders the header, a card per item and the mobile CTA', () => {
    const wrapper = mount(DirectoryCardPanel, {
      props: {
        title: 'Ship Profiles',
        subtitle: 'Ships inspiration.',
        ctaText: 'View all ship profiles',
        ctaHref: '/ships',
        items,
      },
    })

    expect(wrapper.find('h2').text()).toBe('Ship Profiles')
    expect(wrapper.findAllComponents(DirectoryCard)).toHaveLength(2)
    expect(wrapper.findAll('h3[data-part="title"]')).toHaveLength(2)
    expect(wrapper.find('[data-part="mobile-cta"]').attributes('href')).toBe(
      '/ships',
    )
  })

  it('renders nothing without items', () => {
    const wrapper = mount(DirectoryCardPanel, { props: { title: 'Ships' } })
    expect(wrapper.find('section').exists()).toBe(false)
  })

  it('drops the mobile CTA without a link', () => {
    const wrapper = mount(DirectoryCardPanel, {
      props: { title: 'Ships', ctaText: 'View all', items },
    })
    expect(wrapper.find('[data-part="mobile-cta"]').exists()).toBe(false)
  })
})
