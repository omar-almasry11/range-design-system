// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NotFoundHero from '../NotFoundHero.vue'

describe('NotFoundHero', () => {
  it('shows the default title and the way back', () => {
    const wrapper = mount(NotFoundHero)
    expect(wrapper.get('h1').text()).toBe("Oops, we couldn't find that page.")
    expect(wrapper.get('[data-part="cta"]').attributes('href')).toBe('/')
  })

  it('lists the suggestions under their label', () => {
    const wrapper = mount(NotFoundHero, {
      props: {
        listLabel: 'Popular Destinations',
        cards: [{ name: 'Paris', url: '/travel-guides/paris' }],
      },
    })
    expect(wrapper.get('[data-part="list-label"]').text()).toBe(
      'Popular Destinations',
    )
    expect(wrapper.get('[data-part="card"]').attributes('href')).toBe(
      '/travel-guides/paris',
    )
  })
})
