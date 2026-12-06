import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RuledPromoList from '../RuledPromoList.vue'
import RuledPromoLink from '../RuledPromoLink.vue'

const items = [
  { eyebrow: 'Princess Cruises', title: 'Star Princess', href: '/ship/star-princess' },
  { eyebrow: 'Princess Cruises', title: 'Sun Princess', href: '/ship/sun-princess', ctaText: 'See her decks' },
]

describe('RuledPromoList', () => {
  it('renders a heading and one row per item, rows one level below it', () => {
    const wrapper = mount(RuledPromoList, {
      props: { title: 'Princess Cruises ships', ctaText: 'View ship', items },
    })

    expect(wrapper.get('h2').text()).toBe('Princess Cruises ships')
    const rows = wrapper.findAllComponents(RuledPromoLink)
    expect(rows).toHaveLength(2)
    expect(rows[0].props()).toMatchObject({ title: 'Star Princess', ctaText: 'View ship', headingLevel: 'h3' })
    expect(rows[1].props('ctaText')).toBe('See her decks')
    expect(wrapper.findAll('li')).toHaveLength(2)
  })

  it('without a heading, rows use the heading level themselves', () => {
    const wrapper = mount(RuledPromoList, { props: { items } })
    expect(wrapper.findComponent(RuledPromoLink).props('headingLevel')).toBe('h2')
  })

  it('renders nothing without items', () => {
    const wrapper = mount(RuledPromoList, { props: { title: 'Ships', items: [] } })
    expect(wrapper.find('section').exists()).toBe(false)
  })
})
