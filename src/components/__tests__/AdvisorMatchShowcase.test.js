import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AdvisorMatchShowcase from '../AdvisorMatchShowcase.vue'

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

const card = (tag, name) => ({
  tag,
  image: `https://assets.travel-media.co/image/upload/${tag}.jpg`,
  imageAlt: `${tag} image`,
  advisor: name ? { name, href: `/advisor/${tag}`, photo: null } : null,
})

const mountShowcase = (props = {}) =>
  mount(AdvisorMatchShowcase, { props, global: { stubs } })

describe('AdvisorMatchShowcase', () => {
  it('shows the heading and the button, linking to the advisor directory', () => {
    const wrapper = mountShowcase()

    expect(wrapper.get('h2').text()).toBe(
      'Start planning your dream trip with an Ensemble travel advisor',
    )
    const cta = wrapper.get('[data-part="cta"]')
    expect(cta.attributes('href')).toBe('/advisors')
    expect(cta.text()).toBe('Find your match')
    expect(wrapper.find('.splide-stub').exists()).toBe(false)
  })

  it('is dark by default with a white button, and light on request', () => {
    const dark = mountShowcase()
    expect(dark.get('[data-part="panel"]').classes()).toContain('bg-black')
    expect(dark.get('[data-part="cta"]').classes()).toContain('bg-white')

    const light = mountShowcase({ variant: 'light' })
    expect(light.get('[data-part="panel"]').classes()).toContain('bg-accent')
    expect(light.get('[data-part="cta"]').classes()).toContain('bg-primary')
  })

  it('renders one slide per card with an image', () => {
    const wrapper = mountShowcase({
      cards: [
        card('Cruise', 'Sam Okafor'),
        { ...card('Solo'), image: '' },
        card('Family', 'Riley Chen'),
        card('Beach'),
      ],
    })

    expect(
      wrapper.findAll('[data-part="tag"]').map((tag) => tag.text()),
    ).toEqual(['Cruise', 'Family', 'Beach'])
    expect(wrapper.findAll('a[data-part="card"]')).toHaveLength(2)
  })

  it('cycles with a pause button when there are several cards', () => {
    const wrapper = mountShowcase({
      cards: [card('Cruise', 'Sam Okafor'), card('Family', 'Riley Chen')],
      interval: 1000,
    })

    const options = wrapper.findComponent(stubs.Splide).props('options')
    expect(options).toMatchObject({
      type: 'fade',
      rewind: true,
      autoplay: true,
      pauseOnHover: true,
      pauseOnFocus: true,
      // Never faster than three seconds a card.
      interval: 3000,
    })
    expect(options.arrows).toBe(true)
    // Splide binds prev/next and play/pause to these classes.
    expect(wrapper.find('button.splide__arrow--prev').exists()).toBe(true)
    expect(wrapper.find('button.splide__arrow--next').exists()).toBe(true)
    const toggle = wrapper.get('button.splide__toggle')
    expect(toggle.find('.splide__toggle__pause').exists()).toBe(true)
    expect(toggle.find('.splide__toggle__play').exists()).toBe(true)
  })

  it('does not cycle a single card', () => {
    const wrapper = mountShowcase({ cards: [card('Cruise', 'Sam Okafor')] })

    expect(wrapper.findComponent(stubs.Splide).props('options').autoplay).toBe(
      false,
    )
    expect(wrapper.find('button.splide__toggle').exists()).toBe(false)
    expect(wrapper.find('.splide__arrows').exists()).toBe(false)
  })

  it('gives each instance its own heading id', () => {
    const first = mountShowcase()
    const second = mountShowcase()
    const firstId = first.get('h2').attributes('id')

    expect(first.get('section').attributes('aria-labelledby')).toBe(firstId)
    expect(second.get('h2').attributes('id')).not.toBe(firstId)
  })

  it('loads images only for the card on screen and those either side', async () => {
    const cards = [
      'Cruise',
      'Family',
      'Solo',
      'Luxury',
      'Beach',
      'Arts',
      'Wellness',
      'Culinary',
    ].map((tag) => card(tag, `${tag} Advisor`))
    const wrapper = mountShowcase({ cards })
    const loaded = () =>
      wrapper
        .findAll('.splide-slide-stub')
        .map((slide, index) => (slide.find('img').exists() ? index : null))
        .filter((index) => index !== null)

    // The first card, the next, and the last (the previous one, wrapping).
    expect(loaded()).toEqual([0, 1, 7])

    // Moving on loads the next one along; loaded images stay.
    await wrapper.findComponent(stubs.Splide).vm.$emit('splide:move', null, 2)
    expect(loaded()).toEqual([0, 1, 2, 3, 7])
  })
})
