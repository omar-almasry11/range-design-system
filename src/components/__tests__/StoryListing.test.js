// @vitest-environment happy-dom
import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import StoryListing from '../StoryListing.vue'

const story = (n) => ({ title: `S${n}`, href: `/s/${n}` })

describe('StoryListing', () => {
  it('appends the next page from loadMore and hides Show More at the total', async () => {
    const loadMore = vi.fn(async (offset) => ({ items: [story(offset + 1)] }))
    const wrapper = mount(StoryListing, {
      props: { items: [story(1)], total: 2, loadMore },
    })
    const more = () =>
      wrapper.findAll('button').find((b) => /Show More/.test(b.text()))
    await more().trigger('click')
    await flushPromises()
    expect(loadMore).toHaveBeenCalledWith(1)
    expect(wrapper.findAll('[data-part="item"]')).toHaveLength(2)
    expect(more()).toBeUndefined()
  })

  it('puts the ad after the given number of stories', () => {
    const wrapper = mount(StoryListing, {
      props: {
        items: [1, 2, 3].map(story),
        ad: { kind: 'image', image: 'a.jpg' },
        adAfter: 2,
      },
    })
    const items = wrapper.findAll('[data-part="list"] > li')
    expect(items[2].attributes('data-part')).toBe('insert')
  })
})
