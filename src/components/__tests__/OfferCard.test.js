import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import OfferCard from '../OfferCard.vue'
import CtaButton from '../CtaButton.vue'
import PillBadge from '../PillBadge.vue'
import OfferCardGrid from '../OfferCardGrid.vue'

const offer = {
  name: 'Fourth night free on the coast',
  href: '/offers/fourth-night-free',
  image: 'https://example.com/offer.jpg',
  imageAlt: 'Pool at sunset',
  partner: 'Coastal Resorts',
  dateRange: 'Jan 1, 2027 &ndash; Mar 31, 2027',
  duration: '7 Nights',
  route: 'Miami to Barcelona',
  ship: 'Ocean Voyager',
  destination: 'Mexico',
  summaryHtml: '<p>Resort credit and daily breakfast.</p>',
}

describe('OfferCard', () => {
  it('links the image and the heading to the offer', () => {
    const wrapper = mount(OfferCard, { props: offer })
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))

    expect(hrefs).toEqual([offer.href, offer.href])
    expect(wrapper.get('[data-part="title"] a').text()).toBe(offer.name)
    expect(wrapper.get('img').attributes('alt')).toBe('Pool at sunset')
  })

  it('renders the dates as HTML with the duration after them', () => {
    const wrapper = mount(OfferCard, { props: offer })
    expect(wrapper.get('[data-part="dates"]').text()).toBe(
      'Jan 1, 2027 – Mar 31, 2027 (7 Nights)',
    )
    expect(wrapper.get('[data-part="summary"]').html()).toContain(
      '<p>Resort credit and daily breakfast.</p>',
    )
  })

  it('only renders the meta rows it has data for', () => {
    const wrapper = mount(OfferCard, {
      props: { ...offer, ship: '', route: '' },
    })
    const rows = wrapper.findAll('[data-part="meta-row"]')
    expect(rows).toHaveLength(1)
    expect(rows[0].text()).toBe('Mexico')
  })

  it('switches the exclusive mark and shell with the variant', () => {
    const listing = mount(OfferCard, {
      props: { ...offer, ensembleExclusive: true },
    })
    expect(listing.classes()).toContain('rounded-brd-xs')
    expect(listing.find('[data-part="seal"] svg').exists()).toBe(true)
    expect(listing.findComponent(PillBadge).exists()).toBe(false)

    const compact = mount(OfferCard, {
      props: { ...offer, ensembleExclusive: true, variant: 'compact' },
    })
    expect(compact.classes()).toContain('rounded-brd-sm')
    expect(compact.findComponent(PillBadge).exists()).toBe(true)
    expect(compact.find('[data-part="seal"]').exists()).toBe(false)

    const plain = mount(OfferCard, { props: offer })
    expect(plain.find('[data-part="seal"]').exists()).toBe(false)
  })

  it('honours headingLevel', () => {
    const wrapper = mount(OfferCard, {
      props: { ...offer, headingLevel: 'h2' },
    })
    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H2')
  })
})

describe('OfferCardGrid', () => {
  const offers = [offer, { ...offer, href: '/offers/second', name: 'Second' }]

  it('renders one card per offer with the shared variant', () => {
    const wrapper = mount(OfferCardGrid, {
      props: { offers, variant: 'compact' },
    })
    const cards = wrapper.findAllComponents(OfferCard)
    expect(cards).toHaveLength(2)
    expect(cards[1].props('variant')).toBe('compact')
    expect(cards[1].classes()).toContain('rounded-brd-sm')
    expect(wrapper.find('header').exists()).toBe(false)
  })

  it('renders the heading and the default CTA label', () => {
    const wrapper = mount(OfferCardGrid, {
      props: { offers, title: 'Related Offers', linkUrl: '/offers' },
    })
    expect(wrapper.get('h2').text()).toBe('Related Offers')
    const cta = wrapper.getComponent(CtaButton)
    expect(cta.attributes('href')).toBe('/offers')
    expect(cta.text()).toBe('View All Offers')
  })

  it('renders nothing without offers', () => {
    const wrapper = mount(OfferCardGrid, { props: { title: 'Empty' } })
    expect(wrapper.find('section').exists()).toBe(false)
  })
})
