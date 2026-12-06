import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import AdvisorPlanningCallout from '../AdvisorPlanningCallout.vue'

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('AdvisorPlanningCallout', () => {
  it('gently changes the phrase and lets visitors pause it', async () => {
    const wrapper = mount(AdvisorPlanningCallout, {
      props: {
        phrases: ['Antarctica cruise', 'dream honeymoon'],
        intervalMs: 2000,
      },
    })
    expect(wrapper.get('[data-part="phrase"]').text()).toBe('Antarctica cruise')
    vi.advanceTimersByTime(2000)
    await nextTick()
    expect(wrapper.get('[data-part="phrase"]').text()).toBe('dream honeymoon')

    const toggle = wrapper.get('[data-part="toggle"]')
    expect(toggle.text()).toBe('')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-label')).toBe('Play the trip phrases')
    vi.advanceTimersByTime(4000)
    await nextTick()
    expect(wrapper.get('[data-part="phrase"]').text()).toBe('dream honeymoon')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-label')).toBe('Pause the trip phrases')
    vi.advanceTimersByTime(2000)
    await nextTick()
    expect(wrapper.get('[data-part="phrase"]').text()).toBe('Antarctica cruise')
    expect(wrapper.get('a').attributes('href')).toBe('/advisors')
    wrapper.unmount()
  })

  it('shows a phrase image after the text, and none when a phrase has no image', async () => {
    const wrapper = mount(AdvisorPlanningCallout, {
      props: {
        phrases: [
          { text: 'Antarctica cruise', image: '/ship.svg' },
          { text: 'Broadway weekend' },
        ],
        intervalMs: 2000,
      },
    })

    const phrase = wrapper.get('[data-part="phrase"]')
    expect(phrase.text()).toBe('Antarctica cruise')
    const icon = phrase.get('img[data-part="icon"]')
    expect(icon.attributes('src')).toBe('/ship.svg')
    // Decorative: screen readers get the stable sentence instead.
    expect(icon.attributes('alt')).toBe('')
    // The width-reserving copy makes room for an icon.
    expect(wrapper.find('[data-part="icon-space"]').exists()).toBe(true)

    vi.advanceTimersByTime(2000)
    await nextTick()
    expect(wrapper.get('[data-part="phrase"]').text()).toBe('Broadway weekend')
    expect(wrapper.find('[data-part="phrase"] img').exists()).toBe(false)
    wrapper.unmount()
  })

  it('skips empty phrases and reserves no icon space without images', () => {
    const wrapper = mount(AdvisorPlanningCallout, {
      props: { phrases: [{ text: '  ' }, 'family beach vacation'] },
    })

    expect(wrapper.get('[data-part="phrase"]').text()).toBe(
      'family beach vacation',
    )
    expect(wrapper.find('[data-part="icon-space"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('does not start motion when the visitor requests reduced motion', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    )
    const wrapper = mount(AdvisorPlanningCallout, {
      props: { phrases: ['A', 'B'] },
    })
    vi.advanceTimersByTime(8000)
    await nextTick()
    expect(wrapper.get('[data-part="phrase"]').text()).toBe('A')
    expect(wrapper.find('button').exists()).toBe(false)
    wrapper.unmount()
  })
})
