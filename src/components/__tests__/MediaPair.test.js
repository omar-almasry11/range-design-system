import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MediaPair from '../MediaPair.vue'
import FigureBlock from '../FigureBlock.vue'
import VideoEmbed from '../VideoEmbed.vue'

const image = (n) => ({
  url: `https://example.com/${n}.jpg`,
  alt: `Image ${n}`,
  caption: `Caption ${n}`,
})

describe('MediaPair', () => {
  it('renders nothing without items', () => {
    expect(mount(MediaPair).find('div').exists()).toBe(false)
  })

  it('renders two figures side by side', () => {
    const wrapper = mount(MediaPair, { props: { items: [image(1), image(2)] } })
    const figures = wrapper.findAllComponents(FigureBlock)
    expect(figures).toHaveLength(2)
    expect(figures[1].props('image')).toBe('https://example.com/2.jpg')
    expect(wrapper.get('[data-part="row"]').classes()).toContain(
      'scr-1024:flex-row',
    )
  })

  it('renders a video item with the framed player', () => {
    const wrapper = mount(MediaPair, {
      props: {
        items: [
          { type: 'video', url: 'https://youtu.be/v5QDdxJUo0g', caption: 'V' },
          image(2),
        ],
      },
    })
    const video = wrapper.getComponent(VideoEmbed)
    expect(video.props('variant')).toBe('framed')
    expect(video.props('caption')).toBe('V')
    expect(wrapper.findAllComponents(FigureBlock)).toHaveLength(1)
  })

  it('drops items without a url and renders the optional title', () => {
    const wrapper = mount(MediaPair, {
      props: { title: 'Two <em>views</em>', items: [image(1), { url: '' }] },
    })
    expect(wrapper.findAll('[data-part="item"]')).toHaveLength(1)
    expect(wrapper.get('h2').html()).toContain('<em>views</em>')
  })
})
