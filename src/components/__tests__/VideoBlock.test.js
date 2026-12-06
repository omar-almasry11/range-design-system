import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import VideoBlock from '../VideoBlock.vue'
import VideoEmbed from '../VideoEmbed.vue'

const URL = 'https://www.youtube.com/embed/v5QDdxJUo0g'

describe('VideoBlock', () => {
  it('renders nothing with no url, title or description', () => {
    expect(mount(VideoBlock).find('.video-block').exists()).toBe(false)
  })

  it('uses the responsive player on story, filling its section', () => {
    const wrapper = mount(VideoBlock, {
      props: {
        url: URL,
        title: 'On <em>deck</em>',
        description: '<p>Copy</p>',
      },
    })
    expect(wrapper.attributes('data-variant')).toBe('story')
    expect(wrapper.get('[data-part="inner"]').classes()).not.toContain(
      'scr-1024:max-w-[75%]',
    )
    expect(wrapper.getComponent(VideoEmbed).props('variant')).toBe('responsive')
    expect(wrapper.get('[data-part="title"]').classes()).toContain(
      'font-semibold',
    )
    expect(wrapper.get('[data-part="description"]').html()).toContain(
      '<p>Copy</p>',
    )
  })

  it('strips tags from the title for the iframe name', () => {
    const wrapper = mount(VideoBlock, {
      props: { url: URL, title: 'On <em>deck</em>' },
    })
    expect(wrapper.get('iframe').attributes('title')).toBe('On deck')
  })

  it('uses the framed player with 107px gutters on inset', () => {
    const wrapper = mount(VideoBlock, {
      props: { url: URL, title: 'The suite', variant: 'inset' },
    })
    expect(wrapper.getComponent(VideoEmbed).props('variant')).toBe('framed')
    expect(wrapper.get('[data-part="player"]').classes()).toContain(
      'scr-1024:px-[107px]',
    )
    expect(wrapper.get('[data-part="title"]').classes()).toContain(
      'type-heading-2',
    )
  })

  it('omits the player when there is no url', () => {
    const wrapper = mount(VideoBlock, { props: { title: 'Coming soon' } })
    expect(wrapper.find('iframe').exists()).toBe(false)
    expect(wrapper.get('[data-part="title"]').text()).toBe('Coming soon')
  })
})
