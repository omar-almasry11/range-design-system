import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SectionHeading from '../SectionHeading.vue'
import CtaButton from '../CtaButton.vue'

describe('SectionHeading', () => {
  it('renders the title as an h2 by default and the subtitle as a p', () => {
    const wrapper = mount(SectionHeading, {
      props: { title: 'Stories', subtitle: 'The latest' },
    })
    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H2')
    expect(wrapper.get('[data-part="title"]').text()).toBe('Stories')
    expect(wrapper.get('[data-part="subtitle"]').element.tagName).toBe('P')
    expect(wrapper.find('[data-part="eyebrow"]').exists()).toBe(false)
  })

  it('honours titleTag and subtitleTag', () => {
    const wrapper = mount(SectionHeading, {
      props: {
        title: 'Offers',
        subtitle: '<p>One</p><p>Two</p>',
        titleTag: 'h1',
        subtitleTag: 'div',
      },
    })
    expect(wrapper.get('[data-part="title"]').element.tagName).toBe('H1')
    const subtitle = wrapper.get('[data-part="subtitle"]')
    expect(subtitle.element.tagName).toBe('DIV')
    expect(subtitle.findAll('p')).toHaveLength(2)
  })

  it('renders HTML in the title, subtitle and eyebrow', () => {
    const wrapper = mount(SectionHeading, {
      props: {
        title: 'Rock &amp; Roll',
        subtitle: 'A <em>new</em> line',
        eyebrow: 'Range <strong>x</strong>',
      },
    })
    expect(wrapper.get('[data-part="title"]').text()).toBe('Rock & Roll')
    expect(wrapper.get('[data-part="subtitle"] em').text()).toBe('new')
    expect(wrapper.get('[data-part="eyebrow"] strong').text()).toBe('x')
  })

  it('leaves out an empty subtitle and shows the button only with text and link', () => {
    const noCta = mount(SectionHeading, {
      props: { title: 'A', subtitle: '  ', ctaText: 'More' },
    })
    expect(noCta.find('[data-part="row"]').exists()).toBe(false)
    expect(noCta.findComponent(CtaButton).exists()).toBe(false)

    const withCta = mount(SectionHeading, {
      props: { title: 'A', ctaText: 'More', ctaHref: '/more' },
    })
    expect(withCta.getComponent(CtaButton).props('href')).toBe('/more')
    expect(withCta.getComponent(CtaButton).text()).toBe('More')
  })

  it('sets the size on the title, and alignment and tone on the heading', () => {
    const wrapper = mount(SectionHeading, {
      props: { title: 'A', size: 'md', align: 'center', tone: 'light' },
    })
    expect(wrapper.get('[data-part="title"]').classes()).toContain(
      'type-subtitle-2',
    )
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['text-center', 'text-white']),
    )
  })
})
