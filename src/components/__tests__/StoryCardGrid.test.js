import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StoryCardGrid from '../StoryCardGrid.vue'

const items = [
  {
    title: 'Market <em>mornings</em>',
    href: '/stories/market-mornings',
    image: 'https://example.com/market.jpg',
    imageAlt: 'Market stall',
    category: 'Food & Drink',
    authors: ['Range Editors', 'Field Correspondent'],
  },
  {
    title: 'Crossing the estuary',
    href: '/stories/crossing-the-estuary',
    image: 'https://example.com/estuary.jpg',
  },
  {
    title: 'Highland weavers',
    href: '/stories/highland-weavers',
    image: 'https://example.com/weavers.jpg',
  },
]

describe('StoryCardGrid', () => {
  it('links each whole card and renders title HTML, category and byline', () => {
    const wrapper = mount(StoryCardGrid, { props: { items } })

    const cards = wrapper.findAll('a[data-part="card"]')
    expect(cards.map((a) => a.attributes('href'))).toEqual([
      '/stories/market-mornings',
      '/stories/crossing-the-estuary',
      '/stories/highland-weavers',
    ])
    const first = wrapper.get('[data-part="card"]')
    expect(first.get('[data-part="title"] em').text()).toBe('mornings')
    expect(first.get('[data-part="category"]').text()).toBe('Food & Drink')
    expect(first.get('[data-part="byline"]').text()).toBe(
      'By Range Editors and Field Correspondent',
    )
    expect(first.get('img').attributes('alt')).toBe('Market stall')
    // No category or authors → no empty caption rows.
    const second = wrapper.findAll('[data-part="card"]')[1]
    expect(second.find('[data-part="category"]').exists()).toBe(false)
    expect(second.find('[data-part="byline"]').exists()).toBe(false)
  })

  it('maps variant and columns onto the layout, with per-variant defaults', () => {
    const itemClasses = (props) =>
      mount(StoryCardGrid, { props: { items, ...props } })
        .get('[data-part="item"]')
        .classes()

    // square: two per row by default.
    expect(itemClasses()).toContain('scr-1024:basis-[40%]')

    // list: one per row by default, a rule under each story.
    const list = itemClasses({ variant: 'list' })
    expect(list).toEqual(expect.arrayContaining(['border-b', 'pb-sp-l']))

    // Out-of-range columns fall back to the variant's nearest valid value.
    expect(itemClasses({ variant: 'list', columns: 3 })).toContain(
      'scr-1024:w-[47%]',
    )
  })

  it('sizes images for the variant', () => {
    const list = mount(StoryCardGrid, { props: { items, variant: 'list' } })
    expect(list.get('img').attributes('sizes')).toBe('280px')

    const three = mount(StoryCardGrid, { props: { items, columns: 3 } })
    expect(three.get('img').attributes('sizes')).toBe(
      '(min-width: 1024px) 700px, 92vw',
    )
  })

  it('honours headingLevel', () => {
    const wrapper = mount(StoryCardGrid, {
      props: { items, headingLevel: 'h2' },
    })
    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H2')
  })

  it('splits the links when a tag is itself a link', () => {
    const wrapper = mount(StoryCardGrid, {
      props: {
        items: [
          {
            ...items[1],
            tags: [
              {
                label: 'Adventure',
                href: '/new-stories?travelTypes=adventure',
              },
              { label: 'Luxury' },
            ],
          },
        ],
      },
    })

    expect(wrapper.find('a[data-part="card"]').exists()).toBe(false)
    expect(wrapper.get('[data-part="category"]').text()).toBe(
      'Adventure • Luxury',
    )
    expect(wrapper.get('[data-part="category"] a').attributes('href')).toBe(
      '/new-stories?travelTypes=adventure',
    )
    expect(wrapper.get('[data-part="title"] a').attributes('href')).toBe(
      '/stories/crossing-the-estuary',
    )
    // The image repeats the title link, so it's hidden from assistive tech.
    expect(wrapper.get('a[data-part="media"]').attributes('tabindex')).toBe(
      '-1',
    )
  })

  it('renders the insert slot after the given number of stories', () => {
    const wrapper = mount(StoryCardGrid, {
      props: { items, insertAfter: 2 },
      slots: { insert: '<div class="ad">Ad</div>' },
    })
    const rows = wrapper.findAll('[data-part="list"] > li')
    expect(rows).toHaveLength(4)
    expect(rows[2].find('.ad').exists()).toBe(true)

    // Fewer stories than insertAfter: the insert follows the last one.
    const short = mount(StoryCardGrid, {
      props: { items: items.slice(0, 1), insertAfter: 6 },
      slots: { insert: '<div class="ad">Ad</div>' },
    })
    const shortRows = short.findAll('[data-part="list"] > li')
    expect(shortRows[1].find('.ad').exists()).toBe(true)
  })

  it('emits loadMore from the button, but not while loading', async () => {
    const wrapper = mount(StoryCardGrid, { props: { items, hasMore: true } })
    const button = wrapper.get('[data-part="footer"] button')
    expect(button.text()).toBe('Show More')
    await button.trigger('click')
    expect(wrapper.emitted('loadMore')).toHaveLength(1)

    await wrapper.setProps({ loading: true })
    expect(button.text()).toBe('Loading...')
    expect(button.attributes('disabled')).toBeDefined()
    await button.trigger('click')
    expect(wrapper.emitted('loadMore')).toHaveLength(1)
  })

  it('hides the button without more items and shows the empty slot', () => {
    const wrapper = mount(StoryCardGrid, {
      props: { items: [] },
      slots: { empty: '<p class="none">No stories</p>' },
    })
    expect(wrapper.find('ul').exists()).toBe(false)
    expect(wrapper.find('.none').exists()).toBe(true)
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('portrait: three per row by default, two with columns 2', () => {
    const items = [{ title: 'A', href: '/a' }]
    const item = (props) =>
      mount(StoryCardGrid, { props: { items, variant: 'portrait', ...props } })
        .get('[data-part="item"]')
        .classes()
    expect(item()).toContain(
      'scr-1024:basis-[calc((100%-2*var(--spacing-sp-l))/3)]',
    )
    expect(item({ columns: 2 })).toContain(
      'scr-1024:basis-[calc((100%-var(--spacing-sp-l))/2)]',
    )
  })
})
