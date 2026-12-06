// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListingPageHero from '../ListingPageHero.vue'

describe('ListingPageHero', () => {
  it('renders the title as the page h1 and the subtitle as HTML', () => {
    const wrapper = mount(ListingPageHero, {
      props: { title: 'Food &amp; Drink', subtitle: 'Long <em>lunches</em>' },
    })

    expect(wrapper.get('h1').text()).toBe('Food & Drink')
    expect(wrapper.find('em').text()).toBe('lunches')
  })

  it('renders the breadcrumbs, hidden on mobile, before the heading', () => {
    const wrapper = mount(ListingPageHero, {
      props: {
        title: 'Hotels',
        breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Hotels' }],
      },
    })
    const nav = wrapper.get('nav')
    expect(nav.classes()).toContain('max-scr-1024:hidden')
    expect(nav.findAll('li').map((li) => li.text())).toEqual([
      'Home/',
      'Hotels',
    ])
    expect(wrapper.element.firstElementChild).toBe(nav.element)
  })

  it('leaves out the breadcrumbs when there are none', () => {
    const wrapper = mount(ListingPageHero, { props: { title: 'Stories' } })
    expect(wrapper.find('nav').exists()).toBe(false)
  })
})
