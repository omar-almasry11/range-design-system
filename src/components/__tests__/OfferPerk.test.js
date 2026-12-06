// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import OfferPerk from '../OfferPerk.vue'

describe('OfferPerk', () => {
  it('shows the seal for exclusive offers and the pill otherwise', () => {
    const exclusive = mount(OfferPerk, {
      props: { exclusive: true, title: 'T' },
    })
    expect(exclusive.find('[data-part="seal"]').exists()).toBe(true)
    expect(exclusive.find('[data-part="badge"]').exists()).toBe(false)
    const plain = mount(OfferPerk, { props: { title: 'T' } })
    expect(plain.get('[data-part="badge"]').text()).toBe('Offer')
  })

  it('renders the title, rich-text details and footnote', () => {
    const wrapper = mount(OfferPerk, {
      props: {
        title: 'Perks',
        descriptionHtml: '<p><b>Credit</b></p>',
        footnote: 'Book now',
      },
    })
    expect(wrapper.get('h2').text()).toBe('Perks')
    expect(wrapper.get('[data-part="description"] b').text()).toBe('Credit')
    expect(wrapper.get('[data-part="footnote"]').text()).toBe('Book now')
  })
})
