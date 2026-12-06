import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FormTextField from '../FormTextField.vue'

describe('FormTextField', () => {
  it('renders the placeholder as the accessible name when there is no label', () => {
    const input = mount(FormTextField, {
      props: { placeholder: 'First name' },
    }).get('input')

    expect(input.attributes('placeholder')).toBe('First name')
    expect(input.attributes('aria-label')).toBe('First name')
    expect(input.attributes('type')).toBe('text')
  })

  it('ties a visible label to the input', () => {
    const wrapper = mount(FormTextField, {
      props: { label: 'Email', id: 'email-field', type: 'email' },
    })

    expect(wrapper.get('label').attributes('for')).toBe('email-field')
    expect(wrapper.get('input').attributes('id')).toBe('email-field')
    expect(wrapper.get('input').attributes('aria-label')).toBeUndefined()
  })

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(FormTextField, { props: { modelValue: '' } })

    await wrapper.get('input').setValue('Lisbon')

    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['Lisbon'])
  })

  it('applies the variant', () => {
    expect(mount(FormTextField).get('input').classes()).toContain(
      'text-primary',
    )
    expect(
      mount(FormTextField, { props: { variant: 'inverted' } })
        .get('input')
        .classes(),
    ).toContain('text-white')
  })

  it('renders the inline button only with buttonText and emits buttonClick', async () => {
    expect(mount(FormTextField).find('button').exists()).toBe(false)

    const wrapper = mount(FormTextField, { props: { buttonText: 'Sign up' } })
    const button = wrapper.get('button')
    expect(button.text()).toBe('Sign up')
    expect(button.attributes('type')).toBe('button')

    await button.trigger('click')
    await wrapper.get('input').trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('buttonClick')).toHaveLength(2)
  })

  it('shows the error and marks the input invalid', () => {
    const wrapper = mount(FormTextField, {
      props: { id: 'mail', error: 'Please enter a valid email address' },
    })

    expect(wrapper.get('[role="alert"]').text()).toBe(
      'Please enter a valid email address',
    )
    expect(wrapper.get('input').attributes('aria-invalid')).toBe('true')
    expect(wrapper.get('input').attributes('aria-describedby')).toBe(
      'mail-error',
    )
  })
})
