import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ExclusiveAmenitiesCard from '../ExclusiveAmenitiesCard.vue'

const LIST = 'ul'

describe('ExclusiveAmenitiesCard', () => {
  it('lists several amenities with rules, accepting hotel `{ value }` objects', () => {
    const wrapper = mount(ExclusiveAmenitiesCard, {
      props: {
        amenities: [
          { value: 'Room upgrade*' },
          'Daily breakfast for two',
          { value: '' },
        ],
      },
    })

    expect(wrapper.findAll(`${LIST} li`).map((li) => li.text())).toEqual([
      'Room upgrade*',
      'Daily breakfast for two',
    ])
    expect(wrapper.get(`${LIST} li`).classes()).toContain('border-b')
    expect(wrapper.find('[data-part="sentence"]').exists()).toBe(false)
  })

  it('drops the rules with dividers off', () => {
    const wrapper = mount(ExclusiveAmenitiesCard, {
      props: { amenities: ['One', 'Two'], dividers: false },
    })
    expect(wrapper.get(`${LIST} li`).classes()).not.toContain('border-b')
  })

  it('shows a single amenity as a sentence, not a list', () => {
    const wrapper = mount(ExclusiveAmenitiesCard, {
      props: {
        amenities: ['  Exclusive onboard credit on select sailings.  '],
      },
    })
    expect(wrapper.find(LIST).exists()).toBe(false)
    expect(wrapper.get('[data-part="sentence"]').text()).toBe(
      'Exclusive onboard credit on select sailings.',
    )
  })

  it('shows only the badge and heading without amenities', () => {
    const wrapper = mount(ExclusiveAmenitiesCard, {
      props: { title: 'Sail with perks' },
    })
    expect(wrapper.get('h2').text()).toBe('Sail with perks')
    expect(wrapper.find(LIST).exists()).toBe(false)
    expect(wrapper.find('[data-part="sentence"]').exists()).toBe(false)
  })
})
