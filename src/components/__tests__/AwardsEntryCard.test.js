import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AwardsEntryCard from '../AwardsEntryCard.vue'

const nominee = {
  title: 'Best Boutique Hotel',
  image: 'https://example.com/hotel.jpg',
  imageAlt: 'Hotel courtyard',
  descriptionHtml: '<p>A quiet courtyard in the old town.</p>',
  ctaHref: '/awards/partners/courtyard-hotel',
}

const winner = {
  variant: 'winner',
  title: 'Harbour House',
  image: 'https://example.com/winner.jpg',
  description: 'Twelve rooms over the water.',
  year: '2025',
  category: 'Best Boutique Hotel',
  honourableMentions: 'Hillside Lodge, Riverside Inn',
  ctaHref: '/stories/harbour-house',
}

describe('AwardsEntryCard', () => {
  it('renders a nominee with a secondary Learn More link', () => {
    const wrapper = mount(AwardsEntryCard, { props: nominee })

    expect(wrapper.classes()).toContain('rounded-brd-sm')
    expect(wrapper.get('[data-part="title"]').text()).toBe(
      'Best Boutique Hotel',
    )
    expect(wrapper.get('[data-part="description"]').html()).toContain(
      '<p>A quiet courtyard in the old town.</p>',
    )
    const link = wrapper.get('a')
    expect(link.attributes('href')).toBe(nominee.ctaHref)
    expect(link.text()).toBe('Learn More')
    expect(link.classes()).toContain('bg-transparent')
    expect(wrapper.find('[data-part="eyebrow"]').exists()).toBe(false)
  })

  it('maps voteState onto the vote button and emits vote', async () => {
    const hidden = mount(AwardsEntryCard, { props: nominee })
    expect(hidden.find('button').exists()).toBe(false)

    const open = mount(AwardsEntryCard, {
      props: { ...nominee, voteState: 'open' },
    })
    await open.get('button').trigger('click')
    expect(open.get('button').text()).toBe('Vote Now')
    expect(open.emitted('vote')).toHaveLength(1)

    const submitted = mount(AwardsEntryCard, {
      props: { ...nominee, voteState: 'submitted' },
    })
    const button = submitted.get('button')
    expect(button.text()).toBe('Vote Submitted!')
    expect(button.attributes('disabled')).toBeDefined()
  })

  it('renders a winner with eyebrow, label, mentions and Read Story', () => {
    const wrapper = mount(AwardsEntryCard, { props: winner })

    expect(wrapper.classes()).toContain('rounded-brd-m')
    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe(
      '2025 Best Boutique Hotel',
    )
    expect(wrapper.get('[data-part="title"]').text()).toBe(
      'Winner: Harbour House',
    )
    expect(wrapper.get('[data-part="mentions"]').text()).toContain(
      'Hillside Lodge, Riverside Inn',
    )
    const link = wrapper.get('a')
    expect(link.text()).toBe('Read Story')
    expect(link.classes()).toContain('bg-primary')
  })

  it('drops the winner label and vote button where they do not apply', () => {
    const wrapper = mount(AwardsEntryCard, {
      props: { ...winner, titleLabel: '', voteState: 'open' },
    })
    expect(wrapper.get('[data-part="title"]').text()).toBe('Harbour House')
    expect(wrapper.find('button').exists()).toBe(false)
  })
})
