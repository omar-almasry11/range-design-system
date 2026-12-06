import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ImageCardGrid from '../ImageCardGrid.vue'

const items = [
  {
    title: 'Portugal',
    href: '/travel-guides/portugal',
    image: 'https://example.com/portugal.jpg',
    imageAlt: 'Lisbon',
  },
  {
    title: 'Japan',
    href: '/travel-guides/japan',
    image: 'https://example.com/japan.jpg',
  },
]

describe('ImageCardGrid', () => {
  it('renders one linked card per item, in the order given', () => {
    const wrapper = mount(ImageCardGrid, { props: { items } })

    const links = wrapper.findAll('a')
    expect(links.map((a) => a.attributes('href'))).toEqual([
      '/travel-guides/portugal',
      '/travel-guides/japan',
    ])
    expect(wrapper.findAll('[data-part="title"]').map((h) => h.text())).toEqual(
      ['Portugal', 'Japan'],
    )
    expect(wrapper.get('img').attributes('alt')).toBe('Lisbon')
  })

  it('defaults to h3 titles and honours headingLevel', () => {
    expect(
      mount(ImageCardGrid, { props: { items } }).get('[data-part="title"]')
        .element.tagName,
    ).toBe('H3')
    expect(
      mount(ImageCardGrid, { props: { items, headingLevel: 'h2' } }).get(
        '[data-part="title"]',
      ).element.tagName,
    ).toBe('H2')
  })

  // The site's global link rule (_elements.css) underlines an `h3` inside a
  // link; the title opts out with its own utility, not a marker class.
  it('keeps the title plain on hover', () => {
    const wrapper = mount(ImageCardGrid, { props: { items } })
    const classes = wrapper.get('[data-part="title"]').classes()
    expect(classes).toContain('[&:hover]:no-underline')
    expect(classes).not.toContain('cta-title')
  })

  it('lays out columns as a grid, and as a stacking flex row with stackOnMobile', () => {
    const columns = mount(ImageCardGrid, {
      props: { items, layout: 'columns' },
    }).get('[data-part="image-card-grid"] > div')
    expect(columns.classes()).toEqual(
      expect.arrayContaining(['grid', 'grid-cols-2', 'scr-1024:grid-cols-3']),
    )

    const stacked = mount(ImageCardGrid, {
      props: {
        items,
        layout: 'columns',
        variant: 'landscape',
        stackOnMobile: true,
      },
    }).get('[data-part="image-card-grid"] > div')

    expect(stacked.classes()).toEqual(
      expect.arrayContaining(['flex', 'scr-320:flex-col', 'scr-1024:flex-row']),
    )
    expect(stacked.classes()).not.toContain('grid')
  })

  it('sizes images for the fluid portrait slot by default', () => {
    const img = mount(ImageCardGrid, { props: { items } }).get('img')
    expect(img.attributes('sizes')).toBe(
      '(min-width: 1440px) 420px, (min-width: 1024px) 28vw, 45vw',
    )
    expect(img.attributes('height')).toBeUndefined()
  })

  it('reserves the image box in the columns layout', () => {
    const img = mount(ImageCardGrid, {
      props: { items, layout: 'columns' },
    }).get('img')
    expect(img.attributes('width')).toBe('480')
    expect(img.attributes('height')).toBe('600')
  })

  it('renders an empty grid without items', () => {
    expect(mount(ImageCardGrid).findAll('a')).toHaveLength(0)
  })
})
