// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HomepageHero from '../HomepageHero.vue'

const lead = {
  title: 'Three Days in the <em>Andes</em>',
  href: '/stories/andes',
  image: 'https://example.com/andes.jpg',
  imageAlt: 'Mountain town',
  category: 'Ecuador',
  description: 'Colonial plazas',
  authors: ['Ana', 'Ben', 'Cai'],
}

const story = (n) => ({
  title: `Story ${n}`,
  href: `/stories/${n}`,
  image: `https://example.com/${n}.jpg`,
  imageAlt: `Image ${n}`,
  category: `Cat ${n}`,
  authors: [`Author ${n}`],
})

describe('HomepageHero', () => {
  it('renders the lead story as a link with its parts', () => {
    const wrapper = mount(HomepageHero, { props: { lead } })
    const link = wrapper.get('a[data-part="lead"]')

    expect(link.attributes('href')).toBe('/stories/andes')
    expect(link.get('img').attributes('alt')).toBe('Mountain town')
    expect(link.get('h2').get('em').text()).toBe('Andes')
    expect(link.get('[data-part="category"]').text()).toBe('Ecuador')
    expect(link.get('[data-part="description"]').text()).toBe('Colonial plazas')
    expect(link.get('[data-part="byline"]').text()).toBe('By Ana, Ben and Cai')
    expect(wrapper.find('[data-part="mosaic"]').exists()).toBe(false)
  })

  it('splits the first four side stories into two columns', () => {
    const wrapper = mount(HomepageHero, {
      props: { lead, stories: [1, 2, 3, 4, 5].map(story) },
    })
    const [left, right] = wrapper
      .findAll('[data-part="column"]')
      .map((column) =>
        column.findAll('[data-part="card-title"]').map((t) => t.text()),
      )

    expect(left).toEqual(['Story 1', 'Story 2'])
    expect(right).toEqual(['Story 3', 'Story 4'])
    expect(wrapper.findAll('[data-part="card"] h3')).toHaveLength(4)
  })

  it('puts the side titles one level below the lead', () => {
    const wrapper = mount(HomepageHero, {
      props: { lead, stories: [story(1)], headingLevel: 'h3' },
    })
    expect(wrapper.find('[data-part="lead"] h3').exists()).toBe(true)
    expect(wrapper.find('[data-part="card"] h4').exists()).toBe(true)
  })

  it('renders without a lead and leaves out empty bylines and categories', () => {
    const wrapper = mount(HomepageHero, {
      props: { stories: [{ ...story(1), authors: [], category: '' }] },
    })
    expect(wrapper.find('[data-part="lead"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="byline"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="category"]').exists()).toBe(false)
  })
})
