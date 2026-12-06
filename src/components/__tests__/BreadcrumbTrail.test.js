import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BreadcrumbTrail from '../BreadcrumbTrail.vue'

const items = [
  { label: 'Home', href: '/' },
  { label: 'Stories', href: '/stories' },
  { label: 'Island Hopping', href: '/stories/island-hopping' },
]

describe('BreadcrumbTrail', () => {
  it('renders a labelled nav with one list item per crumb', () => {
    const wrapper = mount(BreadcrumbTrail, { props: { items } })
    expect(wrapper.get('nav').attributes('aria-label')).toBe('Breadcrumb')
    const crumbs = wrapper.findAll('li')
    expect(crumbs).toHaveLength(3)
    expect(crumbs[1].get('a').attributes('href')).toBe('/stories')
  })

  it('separates crumbs and marks the last as the current page', () => {
    const wrapper = mount(BreadcrumbTrail, { props: { items } })
    expect(wrapper.findAll('span[aria-hidden="true"]')).toHaveLength(2)
    const links = wrapper.findAll('a')
    expect(links[2].attributes('aria-current')).toBe('page')
    expect(links[0].attributes('aria-current')).toBeUndefined()
  })

  it('renders a crumb without href as text', () => {
    const wrapper = mount(BreadcrumbTrail, {
      props: { items: [{ label: 'Home', href: '/' }, { label: 'Contact Us' }] },
    })
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('li:last-child span').attributes('aria-current')).toBe(
      'page',
    )
  })

  it('applies the mobile behaviour class and renders nothing when empty', () => {
    const hide = mount(BreadcrumbTrail, { props: { items, mobile: 'hide' } })
    expect(hide.get('nav').classes()).toContain('max-scr-1024:hidden')

    const empty = mount(BreadcrumbTrail, { props: { items: [] } })
    expect(empty.find('nav').exists()).toBe(false)
  })
})
