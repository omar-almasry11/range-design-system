// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AdvisorListing from '../AdvisorListing.vue'

const advisors = ['Ann Lee', 'Bo Walsh', 'Cy Park', 'Di Walsh'].map(
  (name, i) => ({ id: String(i), name, href: `/advisor/${i}` }),
)
const stubs = { DynamicIcon: true, DirectoryFilters: true }
const mountListing = (props) =>
  mount(AdvisorListing, { props: { advisors, ...props }, global: { stubs } })
const names = (wrapper) => wrapper.findAll('h2').map((h) => h.text())

describe('AdvisorListing', () => {
  it('pages the cards with Show More', async () => {
    const wrapper = mountListing({ initialCount: 2, increment: 1 })
    expect(names(wrapper)).toEqual(['Ann Lee', 'Bo Walsh'])
    await wrapper.get('[data-part="more"]').trigger('click')
    expect(names(wrapper)).toHaveLength(3)
    await wrapper.get('[data-part="more"]').trigger('click')
    expect(wrapper.find('[data-part="more"]').exists()).toBe(false)
  })

  it('searches by name and resets paging', async () => {
    const wrapper = mountListing({ initialCount: 1 })
    await wrapper.get('input').setValue('walsh')
    expect(names(wrapper)).toEqual(['Bo Walsh'])
    expect(wrapper.find('[data-part="more"]').exists()).toBe(true)
    await wrapper.get('input').setValue('zzz')
    expect(wrapper.find('[data-part="grid"]').exists()).toBe(false)
  })

  it('notes a hand-picked selection with a way back to everyone', () => {
    const wrapper = mountListing({ selection: true })
    const note = wrapper.get('[data-part="note"]')
    expect(note.text()).toContain('Showing 4 featured advisors')
    expect(note.get('a').attributes('href')).toBe('/advisors')
    expect(mountListing().find('[data-part="note"]').exists()).toBe(false)
  })
})
