import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SectionHeaderWithCta from '../SectionHeaderWithCta.vue'

const base = {
  title: 'Stories',
  subtitle: 'Inspiration for your next journey',
  ctaText: 'View all Stories',
  ctaHref: '/stories',
}

describe('SectionHeaderWithCta', () => {
  it('defaults to a split h2 with a linked secondary CTA', () => {
    const wrapper = mount(SectionHeaderWithCta, { props: base })
    expect(wrapper.classes()).toContain('contents')
    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H2')
    expect(wrapper.get('[data-part="subtitle"]').text()).toBe(
      'Inspiration for your next journey',
    )
    const cta = wrapper.get('a[data-part="cta"]')
    expect(cta.attributes('href')).toBe('/stories')
    expect(cta.text()).toBe('View all Stories')
  })

  it('renders no CTA without an href, and never for plain/compact', () => {
    const noHref = mount(SectionHeaderWithCta, {
      props: { ...base, ctaHref: '' },
    })
    expect(noHref.find('[data-part="cta"]').exists()).toBe(false)

    for (const variant of ['plain', 'compact']) {
      const wrapper = mount(SectionHeaderWithCta, {
        props: { ...base, variant },
      })
      expect(wrapper.find('[data-part="cta"]').exists()).toBe(false)
    }
  })

  it('keeps an empty dek as a desktop spacer in split, drops the row otherwise', () => {
    const split = mount(SectionHeaderWithCta, {
      props: { title: 'Hotels', headingLevel: 'h1' },
    })
    expect(split.get('[data-part="title"]').element.tagName).toBe('H1')
    expect(split.get('[data-part="subtitle"]').classes()).toContain(
      'scr-320:hidden',
    )

    const stacked = mount(SectionHeaderWithCta, {
      props: { title: 'Hotels', variant: 'stacked' },
    })
    expect(stacked.find('[data-part="intro"]').exists()).toBe(false)
  })

  it('centres the stacked title on mobile too with mobileTitleCenter', () => {
    const stacked = mount(SectionHeaderWithCta, {
      props: { ...base, variant: 'stacked' },
    })
    expect(stacked.get('[data-part="title"]').classes()).toContain(
      'scr-320:text-left',
    )

    const centred = mount(SectionHeaderWithCta, {
      props: { ...base, variant: 'stacked', mobileTitleCenter: true },
    })
    const title = centred.get('[data-part="title"]').classes()
    expect(title).toContain('text-center')
    expect(title).not.toContain('scr-320:text-left')
  })
})
