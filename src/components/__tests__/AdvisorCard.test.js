// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AdvisorCard from '../AdvisorCard.vue'

const stubs = {
  DynamicIcon: { props: ['data'], template: '<i class="icon" />' },
}

describe('AdvisorCard', () => {
  it('links to the profile with agency, name, icons and destinations', () => {
    const wrapper = mount(AdvisorCard, {
      props: {
        id: '1',
        name: 'Jacqueline Walsh',
        href: '/advisor/jacqueline-walsh',
        image: 'p.jpg',
        agency: 'Destinations Travel',
        icons: ['a', 'b'],
        destinations: ['Italy', 'France'],
        moreDestinations: 3,
      },
      global: { stubs },
    })
    expect(wrapper.get('a').attributes('href')).toBe(
      '/advisor/jacqueline-walsh',
    )
    expect(wrapper.get('img').attributes('alt')).toBe('Jacqueline Walsh')
    expect(wrapper.get('h2').text()).toBe('Jacqueline Walsh')
    expect(wrapper.text()).toContain('Destinations Travel')
    expect(wrapper.findAll('.icon')).toHaveLength(2)
    expect(wrapper.text()).toContain('Italy')
    expect(wrapper.text()).toContain('+3 more')
  })

  it('keeps the portrait space without an image and skips empty rows', () => {
    const wrapper = mount(AdvisorCard, {
      props: { id: '1', name: 'N', href: '#', headingLevel: 'h3' },
      global: { stubs },
    })
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('[data-part="portrait"]').exists()).toBe(true)
    expect(wrapper.find('h3').exists()).toBe(true)
    expect(wrapper.find('[data-part="icons"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="destinations"]').exists()).toBe(false)
  })
})
