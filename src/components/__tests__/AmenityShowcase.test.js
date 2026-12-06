import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AmenityShowcase from '../AmenityShowcase.vue'

const items = [
  {
    title: 'Private Boat Transfers',
    body: '<p>Arrive by water.</p>',
    image: 'https://example.com/boat.jpg',
    imageAlt: 'A boat on the estuary',
  },
  {
    title: 'Market Breakfast',
    body: '<p>Fruit from the morning market.</p>',
    image: 'https://example.com/fruit.jpg',
    imageAlt: 'Tropical fruit',
  },
]

describe('AmenityShowcase', () => {
  it('renders each amenity with its image, title and body', () => {
    const wrapper = mount(AmenityShowcase, { props: { items } })

    expect(wrapper.findAll('[data-part="item"]')).toHaveLength(2)
    expect(wrapper.findAll('img').map((img) => img.attributes('alt'))).toEqual([
      'A boat on the estuary',
      'Tropical fruit',
    ])
    expect(
      wrapper.findAll('[data-part="item-title"]').map((t) => t.text()),
    ).toEqual(['Private Boat Transfers', 'Market Breakfast'])
    expect(wrapper.get('[data-part="body"]').html()).toContain(
      '<p>Arrive by water.</p>',
    )
  })

  it('gives each item its own row in split and one shared row in stacked', () => {
    const split = mount(AmenityShowcase, { props: { items } })
    expect(split.get('[data-part="item"]').classes()).toContain('contents')
    expect(split.findAll('[data-part="row"]')).toHaveLength(2)

    const stacked = mount(AmenityShowcase, {
      props: { items, variant: 'stacked' },
    })
    expect(stacked.get('[data-part="item"]').classes()).toContain('flex')
    expect(stacked.findAll('[data-part="row"]')).toHaveLength(1)
  })

  it('renders the optional section title and honours heading levels', () => {
    const wrapper = mount(AmenityShowcase, {
      props: {
        items,
        title: 'Amenity',
        headingLevel: 'h3',
        itemHeadingLevel: 'h4',
      },
    })

    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H3')
    expect(wrapper.get('[data-part="item-title"]').element.tagName).toBe('H4')

    const untitled = mount(AmenityShowcase, { props: { items } })
    expect(untitled.find('[data-part="title"]').exists()).toBe(false)
  })

  it('renders nothing without items', () => {
    const wrapper = mount(AmenityShowcase, { props: { items: [] } })
    expect(wrapper.find('div').exists()).toBe(false)
  })
})
