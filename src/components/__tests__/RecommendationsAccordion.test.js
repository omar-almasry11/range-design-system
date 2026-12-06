import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RecommendationsAccordion from '../RecommendationsAccordion.vue'

const groups = [
  {
    title: 'Best Restaurants',
    icon: 'culinary-illustration',
    entries: [
      {
        id: 'a',
        title: 'The Harbour Kitchen',
        description: '<p>Waterfront dining.</p>',
        tags: [
          { icon: 'casual', label: 'Casual' },
          { icon: 'family', label: 'Family' },
        ],
      },
      {
        id: 'b',
        title: 'Cliffside Grill',
        ensembleExclusive: true,
        tags: [{ icon: 'fine-dining' }],
      },
    ],
    note: 'Book ahead in high season.',
  },
  {
    title: 'Best Hotels',
    icon: 'hotels-illustration',
    entries: [{ title: 'Cliffside Retreat' }],
  },
]

describe('RecommendationsAccordion', () => {
  it('renders one panel per group and one entry per recommendation', () => {
    const wrapper = mount(RecommendationsAccordion, { props: { groups } })

    const panels = wrapper.findAll('[data-part="title"]')
    expect(panels.map((p) => p.text())).toEqual([
      'Best Restaurants',
      'Best Hotels',
    ])
    expect(wrapper.findAll('[data-part="entry"]')).toHaveLength(3)
    expect(wrapper.get('[data-part="description"]').html()).toContain(
      '<p>Waterfront dining.</p>',
    )
    expect(wrapper.get('[data-part="note"]').text()).toBe(
      'Book ahead in high season.',
    )
  })

  it('renders tag labels only when given and the exclusive wordmark on flagged entries', () => {
    const wrapper = mount(RecommendationsAccordion, { props: { groups } })

    expect(wrapper.findAll('[data-part="tag"]')).toHaveLength(3)
    expect(
      wrapper.findAll('[data-part="tag-label"]').map((l) => l.text()),
    ).toEqual(['Casual', 'Family'])

    const wordmarks = wrapper.findAll('[data-part="exclusive"]')
    expect(wordmarks).toHaveLength(1)
    expect(wordmarks[0].attributes('aria-label')).toBe('Ensemble Exclusive')
  })

  it('honours the section title and heading levels', () => {
    const wrapper = mount(RecommendationsAccordion, {
      props: {
        groups,
        title: 'Highlights',
        titleLevel: 'h2',
        headingLevel: 'h3',
        entryHeadingLevel: 'h4',
      },
    })

    const title = wrapper.get('[data-part="section-title"]')
    expect(title.element.tagName).toBe('H2')
    expect(title.text()).toBe('Highlights')
    expect(
      wrapper.get('.hs-accordion-toggle').element.parentElement.tagName,
    ).toBe('H3')
    expect(wrapper.get('[data-part="entry-title"]').element.tagName).toBe('H4')
  })

  it('omits the section title by default and renders nothing without groups', () => {
    const wrapper = mount(RecommendationsAccordion, { props: { groups } })
    expect(wrapper.find('[data-part="section-title"]').exists()).toBe(false)

    const empty = mount(RecommendationsAccordion, { props: { groups: [] } })
    expect(empty.find('div').exists()).toBe(false)
  })
})
