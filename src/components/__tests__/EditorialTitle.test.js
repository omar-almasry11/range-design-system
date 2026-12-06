import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import EditorialTitle from '../EditorialTitle.vue'

describe('EditorialTitle', () => {
  it('renders eyebrow, h1 title and description for a story', () => {
    const wrapper = mount(EditorialTitle, {
      props: {
        eyebrow: 'Kyoto',
        title: 'Slow Mornings',
        description: '<p>Temple gardens</p>',
      },
    })
    expect(wrapper.classes()).toContain('gap-sp-l')
    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe('Kyoto')
    const title = wrapper.get('[data-part="title"]')
    expect(title.element.tagName).toBe('H1')
    expect(title.attributes('style')).toContain('max-width: 860px')
    expect(wrapper.get('[data-part="description"]').text()).toBe(
      'Temple gardens',
    )
  })

  it('omits a blank eyebrow and the byline when there are no authors', () => {
    const wrapper = mount(EditorialTitle, {
      props: { title: 'T', eyebrow: ' ' },
    })
    expect(wrapper.find('[data-part="eyebrow"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="byline"]').exists()).toBe(false)
  })

  it('joins two linked authors with "and" and appends the date', () => {
    const wrapper = mount(EditorialTitle, {
      props: {
        title: 'T',
        authors: [
          { name: 'First Writer', href: '/authors/first' },
          { name: 'Second Writer', href: '/authors/second' },
        ],
        date: 'October 1, 2026',
      },
    })
    const byline = wrapper.get('[data-part="byline"]')
    expect(byline.text().replace(/\s+/g, ' ')).toBe(
      'By First Writer and Second Writer | October 1, 2026',
    )
    const links = byline.findAll('a')
    expect(links.map((a) => a.attributes('href'))).toEqual([
      '/authors/first',
      '/authors/second',
    ])
  })

  it('applies the offer variant classes and default width', () => {
    const wrapper = mount(EditorialTitle, {
      props: { variant: 'offer', eyebrow: 'Mykonos, Greece', title: 'T' },
    })
    expect(wrapper.classes()).toContain('gap-sp-m')
    expect(wrapper.get('[data-part="eyebrow"]').classes()).toContain(
      'type-caption-3',
    )
    expect(wrapper.get('[data-part="title"]').attributes('style')).toContain(
      'max-width: 856px',
    )
  })

  it('renders the partner kicker', () => {
    const wrapper = mount(EditorialTitle, {
      props: { title: 'T', partnerName: 'Partner Hotels' },
    })
    expect(wrapper.get('[data-part="partner"]').text()).toContain(
      'Partner Hotels',
    )
  })
})
