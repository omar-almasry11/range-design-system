import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import VideoEmbed from '../VideoEmbed.vue'

const YOUTUBE = 'https://www.youtube.com/watch?v=v5QDdxJUo0g&list=abc'

describe('VideoEmbed', () => {
  it('renders nothing without a url', () => {
    const wrapper = mount(VideoEmbed)
    expect(wrapper.find('figure').exists()).toBe(false)
  })

  it('converts share links to embed urls and keeps embed urls intact', () => {
    const share = mount(VideoEmbed, { props: { url: YOUTUBE } })
    expect(share.get('iframe').attributes('src')).toBe(
      'https://www.youtube.com/embed/v5QDdxJUo0g',
    )

    const short = mount(VideoEmbed, {
      props: { url: 'https://youtu.be/v5QDdxJUo0g' },
    })
    expect(short.get('iframe').attributes('src')).toBe(
      'https://www.youtube.com/embed/v5QDdxJUo0g',
    )

    const vimeo = mount(VideoEmbed, {
      props: { url: 'https://vimeo.com/123456' },
    })
    expect(vimeo.get('iframe').attributes('src')).toBe(
      'https://player.vimeo.com/video/123456',
    )

    const embed = 'https://www.youtube.com/embed/v5QDdxJUo0g?start=30'
    const kept = mount(VideoEmbed, { props: { url: embed } })
    expect(kept.get('iframe').attributes('src')).toBe(embed)
  })

  it('applies the framed player by default and renders caption and credits', () => {
    const wrapper = mount(VideoEmbed, {
      props: { url: YOUTUBE, caption: 'At <em>dawn</em>', credits: 'Guide' },
    })
    expect(wrapper.get('iframe').classes()).toContain('min-h-[600px]')
    expect(wrapper.get('[data-part="caption"]').html()).toContain(
      '<em>dawn</em>',
    )
    expect(wrapper.get('[data-part="credits"]').text()).toBe('Guide')
  })

  it('gives YouTube a fixed height and Vimeo the ladder on responsive', () => {
    const youtube = mount(VideoEmbed, {
      props: { url: YOUTUBE, variant: 'responsive' },
    }).get('iframe')
    expect(youtube.attributes('height')).toBe('600')
    expect(youtube.classes()).not.toContain('min-h-[260px]')

    const vimeo = mount(VideoEmbed, {
      props: { url: 'https://player.vimeo.com/video/1', variant: 'responsive' },
    }).get('iframe')
    expect(vimeo.attributes('height')).toBeUndefined()
    expect(vimeo.classes()).toContain('min-h-[260px]')
  })

  it('shows a poster on facade and mounts the iframe on click', async () => {
    const wrapper = mount(VideoEmbed, {
      props: { url: YOUTUBE, variant: 'facade', title: 'River trip' },
    })
    expect(wrapper.find('iframe').exists()).toBe(false)
    expect(wrapper.get('img').attributes('src')).toBe(
      'https://i.ytimg.com/vi/v5QDdxJUo0g/maxresdefault.jpg',
    )

    const button = wrapper.get('button')
    expect(button.attributes('aria-label')).toBe('Play video: River trip')
    await button.trigger('click')

    expect(wrapper.emitted('play')).toHaveLength(1)
    expect(wrapper.get('iframe').attributes('src')).toBe(
      'https://www.youtube.com/embed/v5QDdxJUo0g?autoplay=1',
    )
  })
})
