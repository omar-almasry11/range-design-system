// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DocumentEmbed from '../DocumentEmbed.vue'

describe('DocumentEmbed', () => {
  it('embeds the reader with an accessible name', () => {
    const frame = mount(DocumentEmbed, {
      props: { src: 'https://e.com/r', title: 'Vol 7' },
    }).get('iframe')
    expect(frame.attributes()).toMatchObject({
      src: 'https://e.com/r',
      title: 'Vol 7',
    })
  })

  it('renders nothing without a source', () => {
    expect(mount(DocumentEmbed).find('iframe').exists()).toBe(false)
  })
})
