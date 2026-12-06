import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import IconFactGrid from '../IconFactGrid.vue'

const items = [
  { icon: 'currency-illustration', label: 'Currency', value: 'US dollar' },
  {
    icon: 'smallest-ship-illustration',
    label: 'Smallest Ship',
    value: 'Coastal Explorer<br/>100 guests',
  },
  { icon: 'language-illustration', label: '', value: 'Dropped: no label' },
]

describe('IconFactGrid', () => {
  it('renders a definition list of labelled facts, skipping unlabelled ones', () => {
    const wrapper = mount(IconFactGrid, { props: { items } })

    expect(wrapper.get('dl').exists()).toBe(true)
    expect(wrapper.findAll('dt').map((dt) => dt.text())).toEqual([
      'Currency',
      'Smallest Ship',
    ])
    // Values are HTML so a fact can span two lines.
    expect(wrapper.findAll('dd')[1].html()).toContain('<br>')
  })

  it('defaults to the wrap variant and applies the variant modifier', () => {
    const wrap = mount(IconFactGrid, { props: { items } })
    expect(wrap.get('dl').classes()).toContain('flex-wrap')
    expect(wrap.get('dd').classes()).toContain('type-subtitle-4')

    const fixed = mount(IconFactGrid, { props: { items, variant: 'fixed' } })
    expect(fixed.get('dl').classes()).toContain('grid-cols-[repeat(2,172px)]')
  })

  it('uses the offer type scale for the offer variant', () => {
    const wrapper = mount(IconFactGrid, { props: { items, variant: 'offer' } })
    expect(wrapper.get('dl').classes()).toContain('gap-x-sp-3xl')
    expect(wrapper.get('dt').classes()).toContain('type-heading-3')
    expect(wrapper.get('dd').classes()).toContain('type-subtitle-3')
  })

  it('links the icon and value when a fact has an href', () => {
    const wrapper = mount(IconFactGrid, {
      props: {
        variant: 'offer',
        items: [
          {
            icon: 'cruise-illustration',
            label: 'Ship',
            value: 'Harbour Star',
            href: '/ship/harbour-star',
            italic: true,
          },
        ],
      },
    })

    const links = wrapper.findAll('a')
    expect(links).toHaveLength(2)
    // The icon link is a duplicate target, kept out of the tab order.
    expect(links[0].attributes('tabindex')).toBe('-1')
    expect(links[1].attributes('href')).toBe('/ship/harbour-star')
    expect(links[1].text()).toBe('Harbour Star')
    expect(wrapper.get('dd').classes()).toContain('italic')
  })

  it('renders the optional eyebrow title at the chosen level', () => {
    const none = mount(IconFactGrid, { props: { items } })
    expect(none.find('[data-part="title"]').exists()).toBe(false)

    const titled = mount(IconFactGrid, {
      props: { items, title: 'FAST FACTS', headingLevel: 'h3' },
    })
    const title = titled.get('[data-part="title"]')
    expect(title.element.tagName).toBe('H3')
    expect(title.text()).toBe('FAST FACTS')
  })
})
