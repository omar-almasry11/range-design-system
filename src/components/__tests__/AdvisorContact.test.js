// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AdvisorContact from '../AdvisorContact.vue'

describe('AdvisorContact', () => {
  it('shows the portrait, heading and the contact action', () => {
    const wrapper = mount(AdvisorContact, {
      props: {
        heading: 'Get in touch with Jo',
        image: 'p.jpg',
        imageAlt: 'Jo',
      },
      slots: { default: '<button>Connect with me</button>' },
    })
    expect(wrapper.get('img').attributes('alt')).toBe('Jo')
    expect(wrapper.get('h2').text()).toBe('Get in touch with Jo')
    expect(wrapper.get('button').text()).toBe('Connect with me')
  })

  it('has no image without a portrait', () => {
    const wrapper = mount(AdvisorContact, { props: { heading: 'H' } })
    expect(wrapper.find('img').exists()).toBe(false)
  })
})
