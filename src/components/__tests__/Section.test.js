import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Section from '../Section.vue'
import SectionHeading from '../SectionHeading.vue'
import CtaButton from '../CtaButton.vue'

describe('Section', () => {
  it('renders a section with its content at the content width', () => {
    const wrapper = mount(Section, {
      slots: { default: '<p class="body">Hi</p>' },
    })
    expect(wrapper.element.tagName).toBe('SECTION')
    expect(wrapper.get('[data-part="inner"]').classes()).toContain(
      'max-w-[calc(var(--container-content)+2*var(--page-gutter))]',
    )
    expect(wrapper.find('.body').exists()).toBe(true)
    expect(wrapper.findComponent(SectionHeading).exists()).toBe(false)
  })

  it('passes the heading props to SectionHeading', () => {
    const wrapper = mount(Section, {
      props: {
        title: 'Stories',
        subtitle: 'Latest',
        eyebrow: 'Range',
        titleTag: 'h1',
        headingSize: 'md',
        headingAlign: 'center',
      },
    })
    expect(wrapper.getComponent(SectionHeading).props()).toMatchObject({
      title: 'Stories',
      subtitle: 'Latest',
      eyebrow: 'Range',
      titleTag: 'h1',
      size: 'md',
      align: 'center',
      tone: 'dark',
    })
  })

  it('uses the heading slot instead of the default heading', () => {
    const wrapper = mount(Section, {
      props: { title: 'Ignored' },
      slots: { heading: '<h2 class="custom">Custom</h2>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
    expect(wrapper.findComponent(SectionHeading).exists()).toBe(false)
  })

  it('repeats the button at the end for mobile', () => {
    const wrapper = mount(Section, {
      props: { title: 'Stories', ctaText: 'View all', ctaHref: '/stories' },
      slots: { default: '<div class="grid" />' },
    })
    const buttons = wrapper.findAllComponents(CtaButton)
    // One beside the subtitle (desktop), one after the content (mobile).
    expect(buttons).toHaveLength(2)
    const last = wrapper.get('[data-part="inner"]').element.lastElementChild
    expect(last.getAttribute('data-part')).toBe('cta')
    expect(last.classList.contains('scr-1024:hidden')).toBe(true)
  })

  it('sets width, background and spacing classes', () => {
    const wrapper = mount(Section, {
      props: {
        as: 'div',
        width: 'inset',
        background: 'dark',
        spaceTop: 'none',
        title: 'A',
      },
    })
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        'bg-primary',
        'text-white',
        'pt-0',
        'pb-section-half',
      ]),
    )
    expect(wrapper.classes()).not.toContain('pb-0')
    expect(wrapper.get('[data-part="inner"]').classes()).toContain(
      'max-w-[calc(var(--container-inset)+2*var(--page-gutter))]',
    )
    expect(wrapper.getComponent(SectionHeading).props('tone')).toBe('light')
  })

  it('with ctaOnDesktop off, shows the button only at the end', () => {
    const wrapper = mount(Section, {
      props: {
        title: 'Range Recommends',
        ctaText: 'View all',
        ctaHref: '/x',
        ctaOnDesktop: false,
      },
      slots: { default: '<div />' },
    })
    expect(wrapper.getComponent(SectionHeading).props('ctaText')).toBe('')
    expect(wrapper.findAllComponents(CtaButton)).toHaveLength(1)
    expect(wrapper.find('[data-part="cta"]').exists()).toBe(true)
  })

  it('wraps the content in one body element', () => {
    const wrapper = mount(Section, {
      props: { title: 'A' },
      slots: { default: '<div class="one" /><div class="two" />' },
    })
    const body = wrapper.get('[data-part="body"]')
    expect(body.find('.one').exists() && body.find('.two').exists()).toBe(true)
  })

  it('spaceTop page clears the fixed header', () => {
    const wrapper = mount(Section, { props: { spaceTop: 'page' } })
    expect(wrapper.classes()).toContain('pt-page-top')
    expect(wrapper.classes()).not.toContain('pt-section-half')
  })
})
