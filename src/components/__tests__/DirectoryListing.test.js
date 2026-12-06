// @vitest-environment happy-dom
import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import DirectoryListing from '../DirectoryListing.vue'

const cards = [
  { title: 'Casa Gangotena', location: 'Quito - Ecuador', href: '/a' },
  { title: 'Mashpi Lodge', location: 'Pichincha - Ecuador', href: '/b' },
]

describe('DirectoryListing', () => {
  it('searches title and location after a pause, with an empty state', async () => {
    vi.useFakeTimers()
    const wrapper = mount(DirectoryListing, {
      props: { cards, searchable: true },
    })
    await wrapper.get('input').setValue('quito')
    vi.advanceTimersByTime(300)
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('Casa Gangotena')
    expect(wrapper.text()).not.toContain('Mashpi')
    await wrapper.get('input').setValue('zzz')
    vi.advanceTimersByTime(300)
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).not.toContain('Casa Gangotena')
    vi.useRealTimers()
  })

  it('has no search box unless searchable', () => {
    expect(
      mount(DirectoryListing, { props: { cards } }).find('input').exists(),
    ).toBe(false)
  })
})
