// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import OfferSummary from '../OfferSummary.vue'
import IconFactGrid from '../IconFactGrid.vue'
import FormPanel from '../FormPanel.vue'

describe('OfferSummary', () => {
  it('shows facts, prices with their note, and the form', () => {
    const wrapper = shallowMount(OfferSummary, {
      props: {
        facts: [{ icon: 'x', label: 'Route', value: 'A' }],
        prices: ['US$1'],
        priceNote: 'pp',
        form: { formId: 'f' },
      },
    })
    expect(wrapper.getComponent(IconFactGrid).props('variant')).toBe('offer')
    expect(wrapper.get('[data-part="price"]').text()).toContain('US$1')
    expect(wrapper.get('[data-part="price"]').text()).toContain('pp')
    expect(wrapper.getComponent(FormPanel).props('formId')).toBe('f')
  })

  it('leaves out the price note without prices, and the form without one', () => {
    const wrapper = shallowMount(OfferSummary, {
      props: { priceNote: 'pp', category: 'Suite' },
    })
    expect(wrapper.get('[data-part="price"]').text()).toBe('Suite')
    expect(wrapper.findComponent(FormPanel).exists()).toBe(false)
  })
})
