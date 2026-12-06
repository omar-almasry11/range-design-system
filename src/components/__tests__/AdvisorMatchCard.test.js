import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AdvisorMatchCard from '../AdvisorMatchCard.vue'

const card = {
  tag: 'Cruise',
  image: 'https://assets.travel-media.co/image/upload/cruise.jpg',
  imageAlt: 'Ship in a fjord',
  advisor: {
    name: 'Sam Okafor',
    href: '/advisor/sam-okafor',
    photo: 'https://portal.ensembletravel.com/images/photo.jpg',
  },
}

describe('AdvisorMatchCard', () => {
  it('links to the advisor with the tag, portrait and name', () => {
    const wrapper = mount(AdvisorMatchCard, { props: card })

    const link = wrapper.get('a[data-part="card"]')
    expect(link.attributes('href')).toBe('/advisor/sam-okafor')
    expect(wrapper.get('[data-part="tag"]').text()).toBe('Cruise')
    expect(wrapper.get('[data-part="name"]').text()).toBe('Sam Okafor')
    expect(wrapper.get('[data-part="view"]').text()).toBe('View profile')

    const avatar = wrapper.get('img[data-part="avatar"]')
    expect(avatar.attributes('alt')).toBe('')
    expect(avatar.attributes('width')).toBe('64')
    // Inside the link the card image is decorative.
    expect(wrapper.get('[data-part="image"]').attributes('aria-hidden')).toBe(
      'true',
    )
  })

  it('is not a link without an advisor, and keeps the image alt text', () => {
    const wrapper = mount(AdvisorMatchCard, {
      props: { ...card, advisor: null },
    })

    expect(wrapper.find('a').exists()).toBe(false)
    expect(wrapper.find('[data-part="advisor"]').exists()).toBe(false)
    const image = wrapper.get('[data-part="image"]')
    expect(image.attributes('alt')).toBe('Ship in a fjord')
    expect(image.attributes('aria-hidden')).toBeUndefined()
  })

  it('shows initials when the advisor has no photo', () => {
    const wrapper = mount(AdvisorMatchCard, {
      props: { ...card, advisor: { ...card.advisor, photo: null } },
    })

    expect(wrapper.get('span[data-part="avatar"]').text()).toBe('SO')
    expect(wrapper.find('img[data-part="avatar"]').exists()).toBe(false)
  })

  it('shows initials instead of a broken image when the photo fails to load', async () => {
    const wrapper = mount(AdvisorMatchCard, { props: card })

    await wrapper.get('img[data-part="avatar"]').trigger('error')

    expect(wrapper.find('img[data-part="avatar"]').exists()).toBe(false)
    expect(wrapper.get('span[data-part="avatar"]').text()).toBe('SO')

    // A different photo gets a fresh try.
    await wrapper.setProps({
      advisor: { ...card.advisor, photo: 'https://example.com/new.jpg' },
    })
    expect(wrapper.find('img[data-part="avatar"]').exists()).toBe(true)
  })

  it('keeps the top of the image in frame unless told otherwise', () => {
    const image = (props) =>
      mount(AdvisorMatchCard, { props }).get('[data-part="image"]')
    expect(image(card).classes()).toContain('object-top')
    expect(image({ ...card, imageFocus: 'bottom' }).classes()).toContain(
      'object-bottom',
    )
  })

  it('loads the image eagerly only when asked', () => {
    const lazy = mount(AdvisorMatchCard, { props: card })
    const eager = mount(AdvisorMatchCard, {
      props: { ...card, priority: true },
    })

    expect(lazy.get('[data-part="image"]').attributes('loading')).toBe('lazy')
    expect(eager.get('[data-part="image"]').attributes('loading')).toBe('eager')
  })

  it('leaves the image and photo out while deferred, keeping the text', () => {
    const wrapper = mount(AdvisorMatchCard, {
      props: { ...card, deferImages: true },
    })

    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('[data-part="avatar"]').text()).toBe('')
    expect(wrapper.get('[data-part="tag"]').text()).toBe('Cruise')
    expect(wrapper.get('[data-part="name"]').text()).toBe('Sam Okafor')
  })
})
