import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import DirectoryFilters from '../DirectoryFilters.vue'

const filters = [{ key: 'specialization', placeholder: 'Specialization' }]
const filterData = {
  specialization: [
    { value: 'Cruise', title: 'Cruise', selected: false },
    { value: 'Family', title: 'Family', selected: false },
  ],
}

// The selector is a dropdown; the stub lets a test report a selection.
const Selector = {
  emits: ['selected'],
  template: '<div class="selector-stub" />',
}
const stubs = { FilterMultipleSelector: Selector, FilterItemSelected: true }

// DirectoryFilters navigates by assigning location.href; record it instead.
const realLocation = window.location
const fakeLocation = (url) => {
  const current = new URL(url)
  const location = {
    origin: current.origin,
    pathname: current.pathname,
    search: current.search,
    assigned: null,
    get href() {
      return current.href
    },
    set href(value) {
      location.assigned = new URL(value)
    },
  }
  Object.defineProperty(window, 'location', {
    value: location,
    configurable: true,
  })
  return location
}

const selectCruise = async (props) => {
  const location = fakeLocation(
    'https://www.rangetravel.com/advisors?advisors=jane-doe,john-smith',
  )
  const wrapper = mount(DirectoryFilters, {
    props: { filters, filterData, ...props },
    global: { stubs },
  })
  await wrapper
    .findComponent(Selector)
    .vm.$emit('selected', [filterData.specialization[0]])
  return location.assigned
}

describe('DirectoryFilters', () => {
  afterEach(() => {
    Object.defineProperty(window, 'location', {
      value: realLocation,
      configurable: true,
    })
  })

  it('keeps other query params when a filter changes', async () => {
    const url = await selectCruise()

    expect(url.searchParams.get('specialization')).toBe('Cruise')
    expect(url.searchParams.get('advisors')).toBe('jane-doe,john-smith')
  })

  it('drops the params named in dropOnChange, so filters search everyone', async () => {
    const url = await selectCruise({ dropOnChange: ['advisors'] })

    expect(url.pathname).toBe('/advisors')
    expect(url.searchParams.get('specialization')).toBe('Cruise')
    expect(url.searchParams.has('advisors')).toBe(false)
  })
})
