import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import IconCircleButton from '../IconCircleButton.vue'

describe('IconCircleButton', () => {
  it('renders a labelled button around the icon slot', () => {
    const wrapper = mount(IconCircleButton, {
      props: { label: 'Share' },
      slots: { default: '<svg class="icon" />' },
    })
    const button = wrapper.get('button')
    expect(button.attributes('type')).toBe('button')
    expect(button.attributes('aria-label')).toBe('Share')
    expect(button.find('svg.icon').exists()).toBe(true)
  })

  it('renders a link when href is set, with new-tab attributes on request', () => {
    const plain = mount(IconCircleButton, {
      props: { label: 'Home', href: '/' },
    }).get('a')
    expect(plain.attributes('href')).toBe('/')
    expect(plain.attributes('target')).toBeUndefined()
    expect(plain.attributes('type')).toBeUndefined()

    const external = mount(IconCircleButton, {
      props: { label: 'Instagram', href: 'https://example.com', newTab: true },
    }).get('a')
    expect(external.attributes('target')).toBe('_blank')
    expect(external.attributes('rel')).toBe('noopener noreferrer')
    expect(external.attributes('aria-label')).toBe(
      'Instagram (opens in a new tab)',
    )
  })

  it('applies the inverted colours', () => {
    const wrapper = mount(IconCircleButton, {
      props: { label: 'Share', inverted: true },
    })
    expect(wrapper.classes()).toContain('bg-primary')
    expect(wrapper.classes()).toContain('hover:bg-white')
  })

  it('emits click', async () => {
    const wrapper = mount(IconCircleButton, { props: { label: 'Share' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
