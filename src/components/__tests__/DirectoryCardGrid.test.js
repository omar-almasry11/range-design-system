import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DirectoryCard from '../DirectoryCard.vue'
import DirectoryCardGrid from '../DirectoryCardGrid.vue'

const hotel = {
  title: 'Seaside Retreat',
  href: '/hotel/seaside-retreat',
  image: 'https://example.com/hotel.jpg',
  imageAlt: 'Pool at dusk',
  rating: 4.5,
  location: 'Quito - Ecuador',
  details: [
    { label: 'Airport', value: '12 miles' },
    { label: 'Rooms', value: '' },
    { label: 'Style', value: 'Boutique' },
    { label: 'Setting', value: null },
  ],
}

const makeItems = (count) =>
  Array.from({ length: count }, (_, i) => ({
    title: `Hotel ${i + 1}`,
    href: `/hotel/hotel-${i + 1}`,
  }))

describe('DirectoryCard', () => {
  it('renders a linked card with title, captions and image', () => {
    const wrapper = mount(DirectoryCard, { props: hotel })

    expect(wrapper.get('a').attributes('href')).toBe('/hotel/seaside-retreat')
    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H2')
    expect(wrapper.get('[data-part="title"]').text()).toBe('Seaside Retreat')
    expect(wrapper.get('img').attributes('alt')).toBe('Pool at dusk')
    expect(wrapper.get('img').attributes('height')).toBe('402')
    expect(wrapper.text()).toContain('Quito - Ecuador')
  })

  it('drops empty facts so no stray dividers are left', () => {
    const wrapper = mount(DirectoryCard, { props: hotel })
    const facts = wrapper.findAll('[data-part="fact"]')

    expect(facts.map((f) => f.get('dt').text())).toEqual(['Airport', 'Style'])
    expect(facts.map((f) => f.get('dd').text())).toEqual([
      '12 miles',
      'Boutique',
    ])
    expect(wrapper.get('dl').element.tagName).toBe('DL')
  })

  it('renders stars only with a rating and the eyebrow only when set', () => {
    const withStars = mount(DirectoryCard, { props: hotel })
    expect(withStars.find('[data-part="heading"] > .flex').exists()).toBe(true)

    const ship = mount(DirectoryCard, {
      props: {
        title: 'Northern Light',
        href: '/ship/northern-light',
        eyebrow: 'Northern Star Cruises',
      },
    })
    expect(ship.find('[data-part="heading"] > .flex').exists()).toBe(false)
    expect(ship.get('[data-part="caption"]').text()).toBe(
      'Northern Star Cruises',
    )
    expect(ship.find('dl').exists()).toBe(false)
  })
})

describe('DirectoryCardGrid', () => {
  it('shows initialCount cards and reveals increment more per click', async () => {
    const wrapper = mount(DirectoryCardGrid, {
      props: { items: makeItems(10), initialCount: 4, increment: 4 },
    })
    expect(wrapper.findAllComponents(DirectoryCard)).toHaveLength(4)

    await wrapper.get('button').trigger('click')
    expect(wrapper.findAllComponents(DirectoryCard)).toHaveLength(8)
    expect(wrapper.emitted('showMore')[0]).toEqual([8])

    await wrapper.get('button').trigger('click')
    expect(wrapper.findAllComponents(DirectoryCard)).toHaveLength(10)
    expect(wrapper.emitted('showMore')[1]).toEqual([10])
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('hides the button when everything fits', () => {
    const wrapper = mount(DirectoryCardGrid, { props: { items: makeItems(6) } })
    expect(wrapper.findAllComponents(DirectoryCard)).toHaveLength(6)
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('starts again from the first page when the items change', async () => {
    const wrapper = mount(DirectoryCardGrid, {
      props: { items: makeItems(10), initialCount: 2, increment: 2 },
    })
    await wrapper.get('button').trigger('click')
    expect(wrapper.findAllComponents(DirectoryCard)).toHaveLength(4)

    await wrapper.setProps({ items: makeItems(5) })
    expect(wrapper.findAllComponents(DirectoryCard)).toHaveLength(2)
  })

  it('renders the empty slot without items', () => {
    const wrapper = mount(DirectoryCardGrid, {
      slots: { empty: '<p class="none">No results</p>' },
    })
    expect(wrapper.find('ul').exists()).toBe(false)
    expect(wrapper.find('.none').exists()).toBe(true)
  })
})
