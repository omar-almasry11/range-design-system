import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PillBadge from '../PillBadge.vue'

describe('PillBadge', () => {
  it('renders an outline tag by default', () => {
    const wrapper = mount(PillBadge, { props: { label: 'Safari' } })
    expect(wrapper.classes()).toContain('border-neutral-300')
    expect(wrapper.text()).toBe('Safari')
    expect(wrapper.find('svg').exists()).toBe(false)
  })

  it('renders the Ensemble wordmark and a default label for ensemble-exclusive', () => {
    const wrapper = mount(PillBadge, {
      props: { variant: 'ensemble-exclusive' },
    })
    expect(wrapper.classes()).toContain('bg-primary')
    const svg = wrapper.get('svg')
    expect(svg.attributes('aria-label')).toBe('Ensemble')
    expect(svg.classes()).toContain('fill-white')
    expect(wrapper.get('[data-part="label"]').text()).toBe('Exclusive')
  })

  it('prefers slot content over the label prop', () => {
    const wrapper = mount(PillBadge, {
      props: { label: 'Ignored' },
      slots: { default: '+3' },
    })
    expect(wrapper.text()).toBe('+3')
  })

  it('lets native click listeners fall through to the root', async () => {
    let clicked = 0
    const wrapper = mount(PillBadge, {
      props: { label: 'Japan' },
      attrs: { onClick: () => clicked++ },
    })
    await wrapper.trigger('click')
    expect(clicked).toBe(1)
  })
})
