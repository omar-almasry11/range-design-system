import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import FeaturedOffersShowcase from '../FeaturedOffersShowcase.vue'

// Splide drives the DOM itself; the stubs keep these tests on our markup and
// expose the options it would receive.
const stubs = {
  Splide: {
    props: ['options', 'hasTrack'],
    template: '<section class="splide-stub"><slot /></section>',
  },
  SplideTrack: { template: '<div class="splide-track-stub"><slot /></div>' },
  SplideSlide: { template: '<div class="splide-slide-stub"><slot /></div>' },
}

const offers = [
  {
    name: 'First offer',
    href: '/offers/first',
    image: '/first.jpg',
    imageAlt: 'First view',
    partner: 'Partner one',
    teaser: 'First teaser',
  },
  {
    name: 'Second offer',
    href: '/offers/second',
    image: '/second.jpg',
    imageAlt: 'Second view',
  },
]

const mountShowcase = (props) =>
  mount(FeaturedOffersShowcase, { props, global: { stubs } })

describe('FeaturedOffersShowcase', () => {
  it('shows the heading, intro and a link to all offers, without an eyebrow', () => {
    const wrapper = mountShowcase({ offers })

    expect(wrapper.get('h2').text()).toBe('The latest offers')
    expect(wrapper.get('[data-part="intro"]').text()).toBe(
      'Exceptional journeys and thoughtful extras, selected for you.',
    )
    expect(wrapper.get('a[href="/offers"]').text()).toContain(
      'Explore all offers',
    )
    expect(wrapper.find('[data-part="eyebrow"]').exists()).toBe(false)
  })

  it('renders each offer as one card linking to it', () => {
    const wrapper = mountShowcase({ offers })
    const cards = wrapper.findAll('a[data-part="feature"]')

    expect(cards).toHaveLength(2)
    expect(cards[0].attributes('href')).toBe('/offers/first')
    expect(cards[0].get('h3').text()).toBe('First offer')
    expect(cards[0].get('[data-part="partner"]').text()).toBe('Partner one')
    expect(cards[0].get('img').attributes('alt')).toBe('First view')
    // No nested or duplicate links inside a card.
    expect(cards[0].findAll('a')).toHaveLength(0)
    expect(cards[1].find('[data-part="partner"]').exists()).toBe(false)
  })

  it('autoplays a fade between offers with arrows, a counter and progress', async () => {
    const wrapper = mountShowcase({ offers })
    const splide = wrapper.findComponent(stubs.Splide)

    expect(splide.props('options')).toMatchObject({
      type: 'fade',
      rewind: true,
      arrows: true,
      autoplay: true,
      interval: 6000,
      pauseOnHover: true,
      pauseOnFocus: true,
    })
    // Splide binds prev/next and play/pause to these classes.
    expect(wrapper.find('button.splide__arrow--prev').exists()).toBe(true)
    expect(wrapper.find('button.splide__arrow--next').exists()).toBe(true)
    expect(wrapper.find('button.splide__toggle').exists()).toBe(true)
    expect(wrapper.find('.splide__toggle__pause').exists()).toBe(true)
    expect(wrapper.find('.splide__toggle__play').exists()).toBe(true)
    expect(wrapper.get('[data-part="counter"]').text()).toBe('01 / 02')

    await splide.vm.$emit('splide:move', {}, 1)

    expect(wrapper.get('[data-part="counter"]').text()).toBe('02 / 02')
    const bars = wrapper.findAll('[data-part="bar"]')
    expect(bars).toHaveLength(2)
    expect(bars[1].classes()).toContain('bg-primary')
  })

  it('omits the controls for one offer and renders nothing for none', () => {
    const one = mountShowcase({ offers: offers.slice(0, 1) })
    expect(one.find('[data-part="controls"]').exists()).toBe(false)
    expect(one.findComponent(stubs.Splide).props('options').arrows).toBe(false)
    expect(one.findComponent(stubs.Splide).props('options').autoplay).toBe(
      false,
    )

    const empty = mountShowcase({ offers: [] })
    expect(empty.find('section').exists()).toBe(false)
  })

  it('gives each instance its own heading id', () => {
    const first = mountShowcase({ offers })
    const second = mountShowcase({ offers })
    const firstId = first.get('h2').attributes('id')

    expect(first.get('section').attributes('aria-labelledby')).toBe(firstId)
    expect(second.get('h2').attributes('id')).not.toBe(firstId)
  })
})
