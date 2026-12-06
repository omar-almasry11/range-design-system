import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ImageCard from '../ImageCard.vue'

const card = {
  title: 'Range Stays',
  href: '/magazines/range-stays',
  image: 'https://example.com/stays.jpg',
  imageAlt: 'Range Stays cover',
}

describe('ImageCard', () => {
  it('renders a linked image with an overlaid title', () => {
    const wrapper = mount(ImageCard, { props: card })

    expect(wrapper.get('a').attributes('href')).toBe('/magazines/range-stays')
    expect(wrapper.get('img').attributes('alt')).toBe('Range Stays cover')
    expect(wrapper.get('[data-part="title"]').text()).toBe('Range Stays')
    expect(wrapper.get('[data-part="gradient"]').classes()).toContain(
      'bg-[linear-gradient(270deg,rgba(255,255,255,0)_-51.98%,rgba(0,0,0,0.6)_100%)]',
    )
  })

  it('shows an eyebrow above the title only when given', () => {
    const plain = mount(ImageCard, { props: card })
    expect(plain.find('[data-part="eyebrow"]').exists()).toBe(false)

    const guide = mount(ImageCard, {
      props: { ...card, eyebrow: 'Travel Guide' },
    })
    expect(guide.get('[data-part="eyebrow"]').text()).toBe('Travel Guide')
    expect(guide.get('a').text()).toBe('Travel GuideRange Stays')
  })

  it('defaults to a portrait h3 and honours variant and headingLevel', () => {
    const plain = mount(ImageCard, { props: card })
    expect(plain.classes()).toContain('aspect-[4/5]')
    expect(plain.get('[data-part="title"]').element.tagName).toBe('H3')

    const hero = mount(ImageCard, {
      props: { ...card, variant: 'featured', headingLevel: 'h2' },
    })
    expect(hero.classes()).toContain('aspect-[1380/765]')
    expect(hero.get('[data-part="title"]').element.tagName).toBe('H2')
  })

  // The site's global link rule (_elements.css) underlines an `h3` inside a
  // link; the title opts out with its own utility, not a marker class.
  it('keeps the title plain on hover', () => {
    const wrapper = mount(ImageCard, { props: card })
    const classes = wrapper.get('[data-part="title"]').classes()
    expect(classes).toContain('[&:hover]:no-underline')
    expect(classes).not.toContain('cta-title')
  })

  it('sizes the image for its variant by default', () => {
    const hero = mount(ImageCard, {
      props: { ...card, variant: 'featured' },
    }).get('img')
    expect(hero.attributes('width')).toBe('1380')
    expect(hero.attributes('height')).toBe('765')
    expect(hero.attributes('sizes')).toBe('(min-width: 1440px) 1360px, 100vw')

    const landscape = mount(ImageCard, {
      props: { ...card, variant: 'landscape' },
    }).get('img')
    expect(landscape.attributes('sizes')).toBe(
      '(min-width: 1440px) 560px, (min-width: 1024px) 40vw, 100vw',
    )
  })

  it('lets the parent override the image slot', () => {
    const img = mount(ImageCard, {
      props: {
        ...card,
        imageWidth: 480,
        imageHeight: 600,
        imageSizes: '(min-width: 1024px) 32vw, 48vw',
      },
    }).get('img')
    expect(img.attributes('width')).toBe('480')
    expect(img.attributes('height')).toBe('600')
    expect(img.attributes('sizes')).toBe('(min-width: 1024px) 32vw, 48vw')
  })
})
