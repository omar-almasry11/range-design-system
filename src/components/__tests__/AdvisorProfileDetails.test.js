// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AdvisorProfileDetails from '../AdvisorProfileDetails.vue'

const stubs = { DynamicIcon: true }

describe('AdvisorProfileDetails', () => {
  it('shows about, languages, hours, destinations and specialities', () => {
    const wrapper = mount(AdvisorProfileDetails, {
      props: {
        aboutHtml: '<p>Hello <b>there</b></p>',
        languages: ['English', 'French'],
        hours: [{ day: 'Monday', start: '9:00am', end: '5:00pm' }],
        timezone: 'Eastern Time',
        destinations: ['Worldwide'],
        specialities: [{ label: 'Cruise', icon: 'cruise-illustration' }],
      },
      global: { stubs },
    })
    expect(wrapper.html()).toContain('<b>there</b>')
    expect(wrapper.text()).toContain('Languages:')
    expect(wrapper.text()).toContain('English, French')
    expect(wrapper.text()).toContain('Monday')
    expect(wrapper.text()).toContain('Eastern Time')
    expect(wrapper.text()).toContain('Worldwide')
    expect(wrapper.text()).toContain('Cruise')
  })

  it('shows three certificates, then all on Show More', async () => {
    const wrapper = mount(AdvisorProfileDetails, {
      props: { certificates: ['A', 'B', 'C', 'D'] },
      global: { stubs },
    })
    const count = () => wrapper.findAll('[data-part="certificate"]').length
    expect(count()).toBe(3)
    await wrapper.get('button').trigger('click')
    expect(count()).toBe(4)
    expect(wrapper.get('button').text()).toBe('Show Less')
  })

  it('leaves out what is not on file', () => {
    const wrapper = mount(AdvisorProfileDetails, { global: { stubs } })
    expect(wrapper.find('[data-part="hours"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="certificates"]').exists()).toBe(false)
  })
})
