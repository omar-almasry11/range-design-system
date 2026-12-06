import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StickyCtaBar from '../StickyCtaBar.vue'

const base = {
  title: 'Submit your nomination today',
  ctaText: 'Enter Now',
  ctaHref: '#awards-nomination-form',
}

describe('StickyCtaBar', () => {
  it('renders the headline and CTA copy it is given', () => {
    const wrapper = mount(StickyCtaBar, { props: { ...base, visible: true } })

    expect(wrapper.text()).toContain('Submit your nomination today')
    expect(wrapper.text()).toContain('Enter Now')
    expect(wrapper.get('a').attributes('href')).toBe('#awards-nomination-form')
  })

  it('is hidden from assistive tech and untabbable when not visible', () => {
    const wrapper = mount(StickyCtaBar, { props: { ...base, visible: false } })

    expect(wrapper.get('section').classes()).toContain('invisible')
    expect(wrapper.get('section').attributes('aria-hidden')).toBe('true')
    // Without this the link stays in the tab order while off screen.
    expect(wrapper.get('a').attributes('tabindex')).toBe('-1')
  })

  it('drops the tabindex trap once visible', () => {
    const wrapper = mount(StickyCtaBar, { props: { ...base, visible: true } })

    expect(wrapper.get('section').classes()).toContain('visible')
    expect(wrapper.get('section').attributes('aria-hidden')).toBe('false')
    expect(wrapper.get('a').attributes('tabindex')).toBeUndefined()
  })

  // Regression guard: CtaButton used to swallow @click whenever `href` was
  // set, which silently broke the consumer's smooth-scroll handler.
  it('emits ctaClick even though the button renders as a link', async () => {
    const wrapper = mount(StickyCtaBar, { props: { ...base, visible: true } })

    await wrapper.get('a').trigger('click')

    expect(wrapper.emitted('ctaClick')).toHaveLength(1)
  })

  it("hides HubSpot's bottom bar only while mounted", () => {
    const wrapper = mount(StickyCtaBar, { props: base })
    const html = document.documentElement
    expect(html.classList.contains('has-sticky-cta-bar')).toBe(true)
    wrapper.unmount()
    expect(html.classList.contains('has-sticky-cta-bar')).toBe(false)
  })
})
