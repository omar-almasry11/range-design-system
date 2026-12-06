// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import SearchableImageCardGrid from '../SearchableImageCardGrid.vue'

const items = ['Quito', 'Côte d’Azur', 'Amalfi'].map((title, i) => ({
  title,
  href: `/g/${i}`,
  image: `${i}.jpg`,
}))
const titles = (w) =>
  w
    .findAll(
      '[data-part="image-card-grid"] a, [data-part="image-card-grid"] h2',
    )
    .map((e) => e.text())
    .filter(Boolean)

describe('SearchableImageCardGrid', () => {
  it('lists the cards A–Z with accents folded', () => {
    const wrapper = mount(SearchableImageCardGrid, { props: { items } })
    const html = wrapper.html()
    expect(html.indexOf('Amalfi')).toBeLessThan(html.indexOf('Côte'))
    expect(html.indexOf('Côte')).toBeLessThan(html.indexOf('Quito'))
  })

  it('narrows by title and shows the empty state when nothing matches', async () => {
    const wrapper = mount(SearchableImageCardGrid, { props: { items } })
    await wrapper.get('input').setValue('cote')
    await nextTick()
    expect(wrapper.html()).toContain('Côte')
    expect(wrapper.html()).not.toContain('Quito')
    await wrapper.get('input').setValue('zzz')
    await nextTick()
    expect(wrapper.find('[data-part="image-card-grid"]').exists()).toBe(false)
  })
})
