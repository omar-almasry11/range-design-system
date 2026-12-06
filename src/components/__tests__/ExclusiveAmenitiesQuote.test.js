// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import ExclusiveAmenitiesQuote from '../ExclusiveAmenitiesQuote.vue'
import ExclusiveAmenitiesCard from '../ExclusiveAmenitiesCard.vue'
import FormPanel from '../FormPanel.vue'

describe('ExclusiveAmenitiesQuote', () => {
  it('shows the card beside the form when there are amenities', () => {
    const wrapper = shallowMount(ExclusiveAmenitiesQuote, {
      props: { amenities: ['Breakfast'], form: { formId: 'x' } },
    })
    expect(wrapper.findComponent(ExclusiveAmenitiesCard).exists()).toBe(true)
    expect(wrapper.getComponent(FormPanel).props('formId')).toBe('x')
  })

  it('leaves the card out, form centred, when every amenity is blank', () => {
    const wrapper = shallowMount(ExclusiveAmenitiesQuote, {
      props: { amenities: [' ', { value: '' }] },
    })
    expect(wrapper.findComponent(ExclusiveAmenitiesCard).exists()).toBe(false)
    expect(wrapper.classes()).toContain('scr-1024:max-w-[523px]')
    expect(wrapper.classes()).not.toContain('scr-1024:grid-cols-2')
  })
})
