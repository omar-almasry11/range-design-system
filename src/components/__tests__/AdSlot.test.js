import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AdSlot from '../AdSlot.vue'

describe('AdSlot', () => {
  it('renders a linked desktop and mobile creative for image ads', () => {
    const wrapper = mount(AdSlot, {
      props: {
        kind: 'image',
        href: '/partner',
        image: 'https://example.com/wide.jpg',
        mobileImage: 'https://example.com/square.jpg',
        imageAlt: 'Partner offer',
      },
    })

    const links = wrapper.findAll('a')
    expect(links).toHaveLength(2)
    links.forEach((link) => expect(link.attributes('href')).toBe('/partner'))

    const [desktop, mobile] = wrapper.findAll('img')
    expect(desktop.attributes('src')).toBe('https://example.com/wide.jpg')
    expect(desktop.attributes('width')).toBe('970')
    expect(mobile.attributes('src')).toBe('https://example.com/square.jpg')
    expect(mobile.attributes('width')).toBe('300')
    expect(desktop.attributes('alt')).toBe('Partner offer')
  })

  it('falls back to the desktop creative on mobile', () => {
    const wrapper = mount(AdSlot, {
      props: { kind: 'image', image: 'https://example.com/wide.jpg' },
    })
    const [, mobile] = wrapper.findAll('img')
    expect(mobile.attributes('src')).toBe('https://example.com/wide.jpg')
  })

  it('embeds the right player for each video kind', () => {
    const vimeo = mount(AdSlot, {
      props: { kind: 'vimeo', videoUrl: 'https://player.vimeo.com/video/1' },
    })
    expect(vimeo.get('iframe').attributes('src')).toBe(
      'https://player.vimeo.com/video/1',
    )
    expect(vimeo.get('iframe').attributes('allow')).toContain('autoplay')

    const youtube = mount(AdSlot, {
      props: { kind: 'youtube', videoUrl: 'https://www.youtube.com/embed/x' },
    })
    expect(youtube.get('iframe').attributes('allow')).not.toContain('autoplay')

    const video = mount(AdSlot, {
      props: { kind: 'video', videoUrl: 'https://example.com/ad.mp4' },
    })
    expect(video.get('video source').attributes('src')).toBe(
      'https://example.com/ad.mp4',
    )
    expect(video.find('img').exists()).toBe(false)
  })

  it('labels video ads and renders the description', () => {
    const wrapper = mount(AdSlot, {
      props: {
        kind: 'youtube',
        videoUrl: 'https://www.youtube.com/embed/x',
        description: '<b>Sponsored</b>',
      },
    })
    expect(wrapper.get('[data-part="label"]').text()).toBe('Advertisement')
    expect(wrapper.get('[data-part="description"]').html()).toContain(
      '<b>Sponsored</b>',
    )
  })

  it('gives the feature variant its grey band', () => {
    const wrapper = mount(AdSlot, {
      props: { kind: 'video', variant: 'feature', videoUrl: 'x.mp4' },
    })
    expect(wrapper.classes()).toContain('bg-neutral-200')
  })
})
