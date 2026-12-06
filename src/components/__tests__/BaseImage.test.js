import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseImage from '../BaseImage.vue'
import { IMAGE_LOADER, IMAGE_WIDTHS, imageAlt } from '../image'

const resize = (url, width, quality) =>
  url.startsWith('https://cdn.test/') ? `${url}?w=${width}&q=${quality}` : null
const withLoader = { global: { provide: { [IMAGE_LOADER]: resize } } }

describe('BaseImage', () => {
  it('loads the file as given when the host has no loader', () => {
    const img = mount(BaseImage, {
      props: { url: './photos/harbour.jpg', sizes: '50vw' },
    })
    expect(img.attributes('src')).toBe('./photos/harbour.jpg')
    expect(img.attributes('srcset')).toBeUndefined()
    expect(img.attributes('loading')).toBe('lazy')
  })

  it('offers every width through the host loader when sizes is relative', () => {
    const img = mount(BaseImage, {
      props: { url: 'https://cdn.test/a.jpg', sizes: '50vw', width: 600 },
      ...withLoader,
    })
    expect(img.attributes('src')).toBe('https://cdn.test/a.jpg?w=600&q=auto')
    const widths = img
      .attributes('srcset')
      .split(', ')
      .map((part) => Number(part.split(' ')[1].replace('w', '')))
    expect(widths).toEqual(IMAGE_WIDTHS)
  })

  it('offers a 1x and 2x pair for a fixed size', () => {
    const img = mount(BaseImage, {
      props: { url: 'https://cdn.test/a.jpg', width: 290 },
      ...withLoader,
    })
    expect(img.attributes('sizes')).toBe('290px')
    expect(img.attributes('srcset')).toBe(
      'https://cdn.test/a.jpg?w=290&q=auto 290w, https://cdn.test/a.jpg?w=580&q=auto 580w',
    )
  })

  it('leaves an image the loader cannot resize alone', () => {
    const img = mount(BaseImage, {
      props: { url: '/logo.svg' },
      ...withLoader,
    })
    expect(img.attributes('src')).toBe('/logo.svg')
    expect(img.attributes('srcset')).toBeUndefined()
  })

  it('takes a loader of its own over the host one', () => {
    const img = mount(BaseImage, {
      props: { url: 'https://cdn.test/a.jpg', loader: () => null },
      ...withLoader,
    })
    expect(img.attributes('srcset')).toBeUndefined()
  })

  it('reserves the box and loads the main image eagerly', () => {
    const img = mount(BaseImage, {
      props: { url: '/a.jpg', width: 664, height: 402, priority: true },
    })
    expect(img.attributes()).toMatchObject({
      width: '664',
      height: '402',
      loading: 'eager',
      fetchpriority: 'high',
    })
  })

  it('reads a text alternative from the file name when none is given', () => {
    expect(imageAlt('', '/photos/quito-old_town.jpg?v=2')).toBe(
      'Quito Old Town',
    )
    expect(imageAlt('Harbour', '/x.jpg')).toBe('Harbour')
    expect(
      mount(BaseImage, { props: { url: '/quito.jpg' } }).attributes('alt'),
    ).toBe('Quito')
  })
})
