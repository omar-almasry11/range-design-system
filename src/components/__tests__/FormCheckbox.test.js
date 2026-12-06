import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FormCheckbox from '../FormCheckbox.vue'

describe('FormCheckbox', () => {
  it('renders a label tied to the checkbox', () => {
    const wrapper = mount(FormCheckbox, {
      props: { label: 'Cruise', id: 'cruise' },
    })

    expect(wrapper.get('label').text()).toBe('Cruise')
    expect(wrapper.get('label').attributes('for')).toBe('cruise')
    expect(wrapper.get('input').attributes('type')).toBe('checkbox')
  })

  it('generates distinct ids when none are given', () => {
    const a = mount(FormCheckbox, { props: { label: 'A' } })
    const b = mount(FormCheckbox, { props: { label: 'B' } })

    expect(a.get('input').attributes('id')).not.toBe(
      b.get('input').attributes('id'),
    )
  })

  it('emits a boolean in single mode', async () => {
    const wrapper = mount(FormCheckbox, {
      props: { label: 'Safari', modelValue: false },
    })

    await wrapper.get('input').setValue(true)

    expect(wrapper.emitted('update:modelValue')[0]).toEqual([true])
  })

  it('adds its value to an array model', async () => {
    const wrapper = mount(FormCheckbox, {
      props: { label: 'City', value: 'city', modelValue: ['cruise'] },
    })

    await wrapper.get('input').setValue(true)

    expect(wrapper.emitted('update:modelValue')[0]).toEqual([
      ['cruise', 'city'],
    ])
  })

  it('renders slot content as the label', () => {
    const wrapper = mount(FormCheckbox, {
      slots: { default: 'I agree to the <a href="#">terms</a>' },
    })

    expect(wrapper.get('label a').text()).toBe('terms')
  })
})
