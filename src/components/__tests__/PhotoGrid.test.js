// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PhotoGrid from '../PhotoGrid.vue'

describe('PhotoGrid', () => {
  it('shows the photos, or the loading / error line instead', () => {
    expect(
      mount(PhotoGrid, {
        props: { photos: [{ id: '1', url: 'a.jpg' }] },
      }).findAll('img'),
    ).toHaveLength(1)
    expect(mount(PhotoGrid, { props: { loading: true } }).text()).toBe(
      'Loading…',
    )
    expect(mount(PhotoGrid, { props: { error: 'Nope' } }).text()).toBe('Nope')
  })
})
