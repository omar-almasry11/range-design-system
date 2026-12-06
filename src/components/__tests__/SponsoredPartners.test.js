// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import SponsoredPartners from '../SponsoredPartners.vue'
import FeaturedPartnerSlider from '../FeaturedPartnerSlider.vue'

const slide = { title: 'T', href: '#' }

describe('SponsoredPartners', () => {
  it('renders one slider per group with slides', () => {
    const wrapper = shallowMount(SponsoredPartners, {
      props: {
        groups: [
          { label: 'Hotel', slides: [slide] },
          { label: 'Cruise', slides: [] },
          { label: 'Experience', slides: [slide] },
        ],
      },
    })
    expect(
      wrapper
        .findAllComponents(FeaturedPartnerSlider)
        .map((s) => s.props('label')),
    ).toEqual(['Hotel', 'Experience'])
  })

  it('renders nothing without any slides', () => {
    const wrapper = shallowMount(SponsoredPartners, {
      props: { groups: [{ label: 'Hotel', slides: [] }] },
    })
    expect(wrapper.find('div').exists()).toBe(false)
  })
})
