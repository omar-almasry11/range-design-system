import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('../../internal/stores', () => ({
  useMainStore: () => ({
    setHubspotFormConfig: vi.fn(),
    setHubspotFormSubmitted: vi.fn(),
    getHubspotFormSubmitted: false,
  }),
}))

const { default: CtaBanner } = await import('../CtaBanner.vue')

const base = {
  title: 'Start planning your <em>trip</em>',
  text: 'Talk to a travel advisor.',
  image: 'https://example.com/coast.jpg',
  imageAlt: 'A quiet coastline',
}

describe('CtaBanner', () => {
  it('renders the image variant with its copy, image and cream panel', () => {
    const wrapper = mount(CtaBanner, { props: base })

    expect(wrapper.classes()).toContain('max-w-sp-scr-1440')
    expect(wrapper.get('h2').html()).toContain('<em>trip</em>')
    expect(wrapper.get('[data-part="text"]').text()).toBe(
      'Talk to a travel advisor.',
    )
    expect(wrapper.get('img').attributes('alt')).toBe('A quiet coastline')
    expect(wrapper.attributes('style')).toContain('background-color')
  })

  it('renders no action without ctaText', () => {
    const wrapper = mount(CtaBanner, { props: base })
    expect(wrapper.find('a').exists()).toBe(false)
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('renders a link action and emits ctaClick', async () => {
    const wrapper = mount(CtaBanner, {
      props: {
        ...base,
        variant: 'bar',
        ctaText: 'Vote now',
        ctaHref: '/vote',
      },
    })
    const link = wrapper.get('a')
    expect(link.attributes('href')).toBe('/vote')
    expect(link.classes()).toContain('min-w-[241px]')

    await link.trigger('click')
    expect(wrapper.emitted('ctaClick')).toHaveLength(1)
  })

  it('opens a modal form when `modal` is set', () => {
    const wrapper = mount(CtaBanner, {
      props: {
        ...base,
        variant: 'panel',
        ctaText: 'Contact an advisor',
        modal: { formId: 'form-guid', variant: 'arrow' },
      },
    })
    const trigger = wrapper.get('button[aria-haspopup="dialog"]')
    expect(trigger.text()).toContain('Contact an advisor')
    expect(trigger.find('[data-part="arrow"]').exists()).toBe(true)
    expect(wrapper.find('a').exists()).toBe(false)
  })

  it('places the action under the copy only for the image variant', () => {
    const props = { ...base, ctaText: 'Go', ctaHref: '/go' }

    const image = mount(CtaBanner, { props })
    expect(image.find('[data-part="content"] a').exists()).toBe(true)

    const panel = mount(CtaBanner, { props: { ...props, variant: 'panel' } })
    expect(panel.find('[data-part="content"] a').exists()).toBe(false)
    expect(panel.find('[data-part="inner"] > a').exists()).toBe(true)
    expect(panel.find('img').exists()).toBe(false)
  })

  it('lets the action slot replace the built-in action', () => {
    const wrapper = mount(CtaBanner, {
      props: { ...base, ctaText: 'Go', ctaHref: '/go' },
      slots: { action: '<span class="custom-action">Custom</span>' },
    })
    expect(wrapper.find('.custom-action').exists()).toBe(true)
    expect(wrapper.find('a').exists()).toBe(false)
  })

  it('honours colour overrides and heading level', () => {
    const wrapper = mount(CtaBanner, {
      props: {
        ...base,
        backgroundColor: 'rgb(1, 2, 3)',
        textColor: 'rgb(4, 5, 6)',
        headingLevel: 'h3',
      },
    })
    expect(wrapper.attributes('style')).toContain('rgb(1, 2, 3)')
    expect(wrapper.attributes('style')).toContain('rgb(4, 5, 6)')
    expect(wrapper.find('h3[data-part="title"]').exists()).toBe(true)
  })
})
