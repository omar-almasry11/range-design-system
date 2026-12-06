import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FormSelect from '../FormSelect.vue'

const options = [
  { value: 'ecuador', label: 'Ecuador' },
  { value: 'japan', label: 'Japan' },
]

describe('FormSelect', () => {
  it('renders a placeholder option followed by the options', () => {
    const wrapper = mount(FormSelect, {
      props: { options, placeholder: 'Select a destination' },
    })
    const rendered = wrapper.findAll('option')

    expect(rendered).toHaveLength(3)
    expect(rendered[0].attributes('value')).toBe('')
    expect(rendered[0].text()).toBe('Select a destination')
    expect(rendered[2].text()).toBe('Japan')
    // Nothing chosen yet: the control is in the placeholder grey.
    expect(wrapper.get('select').classes()).toContain('text-neutral-500')
  })

  it('emits update:modelValue and change with the chosen option', async () => {
    const wrapper = mount(FormSelect, { props: { options } })

    await wrapper.get('select').setValue('japan')

    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['japan'])
    expect(wrapper.emitted('change')[0]).toEqual(['japan', options[1]])
  })

  it('applies the variant and shows errors', () => {
    const wrapper = mount(FormSelect, {
      props: { options, variant: 'inverted', error: 'Required', id: 'dest' },
    })

    expect(wrapper.get('select').classes()).toContain('border-white')
    expect(wrapper.get('select').classes()).toContain('text-white')
    expect(wrapper.get('[role="alert"]').classes()).toContain('text-warning')
    expect(wrapper.get('[role="alert"]').text()).toBe('Required')
    expect(wrapper.get('select').attributes('aria-describedby')).toBe(
      'dest-error',
    )
  })
})
