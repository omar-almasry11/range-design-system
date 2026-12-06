import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Book from '../Book.vue'

const guide = {
  title: 'Marrakech',
  href: '/travel-guides/marrakech',
  image: 'https://assets.travel-media.co/image/upload/marrakech.jpg',
  eyebrow: 'Travel Guide',
}

describe('Book', () => {
  it('links the whole book and shows the photo band, eyebrow and title', () => {
    const wrapper = mount(Book, { props: guide })

    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('/travel-guides/marrakech')
    expect(wrapper.find('[data-part="stripe"] img').exists()).toBe(true)
    expect(wrapper.find('[data-part="eyebrow"]').text()).toBe('Travel Guide')
    expect(wrapper.find('h3[data-part="title"]').text()).toBe('Marrakech')
  })

  it('renders a plain block without a link', () => {
    const wrapper = mount(Book, { props: { title: 'Lisbon' } })
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.attributes('href')).toBeUndefined()
  })

  it('falls back to the title-only cover without an image', () => {
    const stripe = mount(Book, { props: { title: 'Lisbon' } })
    const cover = mount(Book, { props: { title: 'Lisbon', variant: 'cover' } })

    for (const wrapper of [stripe, cover]) {
      expect(wrapper.find('[data-part="stripe"]').exists()).toBe(false)
      expect(wrapper.find('img').exists()).toBe(false)
      expect(
        wrapper.find('[data-part="cover"] [data-part="title"]').text(),
      ).toBe('Lisbon')
    }
  })

  it('puts a full-image cover’s title under the book', () => {
    const wrapper = mount(Book, {
      props: { ...guide, variant: 'cover', imageAlt: 'Issue cover' },
    })

    expect(wrapper.find('[data-part="cover"] img').attributes('alt')).toBe(
      'Issue cover',
    )
    expect(
      wrapper.find('[data-part="cover"] [data-part="title"]').exists(),
    ).toBe(false)
    expect(
      wrapper.find('[data-part="caption"] [data-part="title"]').text(),
    ).toBe('Marrakech')
  })

  it('maps palette tones and accepts custom colours and widths', () => {
    const tone = mount(Book, { props: { title: 'A', color: 'cream' } })
    expect(tone.attributes('style')).toContain(
      '--book-color: var(--color-accent)',
    )
    expect(tone.attributes('style')).toContain(
      '--book-text: var(--color-primary)',
    )
    expect(tone.attributes('style')).toContain('--book-width: 196px')

    const custom = mount(Book, {
      props: {
        title: 'A',
        color: '#1f3a34',
        textColor: '#f9f5ef',
        width: 'clamp(150px, 20vw, 220px)',
      },
    })
    expect(custom.attributes('style')).toContain('--book-color: #1f3a34')
    expect(custom.attributes('style')).toContain('--book-text: #f9f5ef')
    expect(custom.attributes('style')).toContain(
      '--book-width: clamp(150px, 20vw, 220px)',
    )
  })

  it('hides the decorative parts from assistive tech', () => {
    const wrapper = mount(Book, { props: { ...guide, textured: true } })
    for (const part of ['binding', 'texture', 'pages', 'back']) {
      expect(
        wrapper.find(`[data-part="${part}"]`).attributes('aria-hidden'),
      ).toBe('true')
    }
  })

  it('sizes by name, with width taking precedence', () => {
    const style = (props) =>
      mount(Book, { props: { title: 'A', ...props } }).attributes('style')

    expect(style({})).toContain('--book-width: 196px')
    expect(style({ size: 'sm' })).toContain('--book-width: 150px')
    expect(style({ size: 'lg' })).toContain('--book-width: 300px')
    expect(style({ size: 'lg', width: 220 })).toContain('--book-width: 220px')
  })

  it('overlay: sets the eyebrow and title over a full-cover image', () => {
    const wrapper = mount(Book, { props: { ...guide, variant: 'overlay' } })

    expect(wrapper.find('[data-part="stripe"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="cover"] img').exists()).toBe(true)
    expect(wrapper.find('[data-part="gradient"]').classes()).toContain(
      'bg-[linear-gradient(270deg,rgba(255,255,255,0)_-51.98%,rgba(0,0,0,0.6)_100%)]',
    )
    expect(
      wrapper.find('[data-part="cover"] [data-part="eyebrow"]').text(),
    ).toBe('Travel Guide')
    expect(wrapper.find('[data-part="cover"] [data-part="title"]').text()).toBe(
      'Marrakech',
    )
    expect(wrapper.find('[data-part="caption"]').exists()).toBe(false)
  })

  it('tilts on hover by default and can be turned off', () => {
    const tilts = (props) =>
      mount(Book, { props })
        .get('[data-part="cover"]')
        .element.parentElement.className.includes('group-hover/book:')
    expect(tilts(guide)).toBe(true)
    expect(tilts({ ...guide, tilt: false })).toBe(false)
  })

  it('overlay: falls back to the title-only cover without an image', () => {
    const wrapper = mount(Book, {
      props: { title: 'Lisbon', variant: 'overlay' },
    })
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('[data-part="gradient"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="cover"] [data-part="title"]').text()).toBe(
      'Lisbon',
    )
  })
})
