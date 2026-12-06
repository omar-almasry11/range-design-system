import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FeaturedPartnerSlider from '../FeaturedPartnerSlider.vue'

// Splide drives the DOM itself; the stubs keep these tests on our markup.
const stubs = {
  Splide: {
    props: ['options'],
    template: '<section class="splide-stub"><slot /></section>',
  },
  SplideSlide: { template: '<div class="splide-slide-stub"><slot /></div>' },
}

const slides = [
  {
    title: 'Harbour House',
    href: '/hotels/harbour-house',
    image: 'https://example.com/one.jpg',
    descriptionHtml: '<p>Twelve rooms over the water.</p>',
  },
  {
    title: 'Hillside Lodge',
    href: '/hotels/hillside-lodge',
    image: 'https://example.com/two.jpg',
  },
]

const mountSlider = (props) =>
  mount(FeaturedPartnerSlider, { props, global: { stubs } })

describe('FeaturedPartnerSlider', () => {
  it('renders one slide per item with label, title and counter', () => {
    const wrapper = mountSlider({ slides, label: 'Hotel' })
    const rendered = wrapper.findAll('[data-part="slide"]')

    expect(rendered).toHaveLength(2)
    expect(rendered[0].get('[data-part="label"]').text()).toBe('Hotel')
    expect(rendered[1].get('[data-part="title"]').text()).toBe('Hillside Lodge')
    expect(rendered[1].get('[data-part="counter"]').text()).toBe('2 of 2')
  })

  it('keeps one focusable link per slide', () => {
    const slide = mountSlider({ slides }).get('[data-part="slide"]')
    const links = slide.findAll('a')

    expect(links.every((a) => a.attributes('href') === slides[0].href)).toBe(
      true,
    )
    expect(links.filter((a) => a.attributes('tabindex') !== '-1')).toHaveLength(
      1,
    )
  })

  it('passes fade options to Splide and reverses the row for a left image', () => {
    const wrapper = mountSlider({ slides, imagePosition: 'left' })
    const splide = wrapper.findComponent(stubs.Splide)

    expect(splide.props('options')).toMatchObject({
      type: 'fade',
      pagination: false,
    })
    expect(wrapper.get('[data-part="slide"]').classes()).toContain(
      'scr-1024:flex-row-reverse',
    )
  })

  it('renders nothing without slides', () => {
    const wrapper = mountSlider({ slides: [] })
    expect(wrapper.find('.splide-stub').exists()).toBe(false)
  })
})
