import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DetailHero from '../DetailHero.vue'
import ShareBar from '../ShareBar.vue'

const hero = {
  title: 'Ocean Explorer',
  eyebrow: 'Coastal Expeditions',
  eyebrowHref: '/cruise-line/coastal-expeditions',
  image: 'https://example.com/ship.jpg',
  imageAlt: 'The ship at anchor',
  description: '<p>A small expedition ship.</p>',
}

describe('DetailHero', () => {
  it('renders the title as the h1 and the hero image', () => {
    const wrapper = mount(DetailHero, { props: hero })

    expect(wrapper.get('h1').text()).toBe('Ocean Explorer')
    const img = wrapper.get('img')
    expect(img.attributes('alt')).toBe('The ship at anchor')
    expect(img.attributes('width')).toBe('1360')
    expect(img.attributes('height')).toBe('583')
    expect(img.attributes('loading')).toBe('eager')
  })

  it('renders a linked eyebrow when given an href, plain text otherwise', () => {
    const linked = mount(DetailHero, { props: hero })
    const link = linked.get('[data-part="eyebrow"]')
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe('/cruise-line/coastal-expeditions')

    const plain = mount(DetailHero, { props: { ...hero, eyebrowHref: '' } })
    expect(plain.get('[data-part="eyebrow"]').element.tagName).toBe('P')

    const none = mount(DetailHero, { props: { ...hero, eyebrow: '' } })
    expect(none.find('[data-part="eyebrow"]').exists()).toBe(false)
  })

  it('applies the variant class and its image sizes', () => {
    const compact = mount(DetailHero, { props: hero })
    expect(compact.classes()).toContain('scr-576:mb-sp-2xl')
    expect(compact.get('img').attributes('sizes')).toBe(
      '(min-width: 1440px) 1360px, 100vw',
    )

    const spacious = mount(DetailHero, {
      props: { ...hero, variant: 'spacious' },
    })
    expect(spacious.classes()).toContain('scr-320:mb-sp-2xl')
    expect(spacious.get('img').attributes('sizes')).toBe(
      '(min-width: 1440px) 1360px, (min-width: 1024px) 100vw, 361px',
    )
  })

  it('shows the share bar and description, and hides the share bar when empty', () => {
    const wrapper = mount(DetailHero, { props: hero })
    expect(wrapper.findComponent(ShareBar).exists()).toBe(true)
    expect(wrapper.get('[data-part="body"]').html()).toContain(
      'A small expedition ship.',
    )

    const noShare = mount(DetailHero, { props: { ...hero, shareButtons: [] } })
    expect(noShare.findComponent(ShareBar).exists()).toBe(false)
  })

  it('lets the media slot replace the image', () => {
    const wrapper = mount(DetailHero, {
      props: { ...hero, image: '' },
      slots: { media: '<div class="custom-gallery" />' },
    })
    expect(wrapper.find('.custom-gallery').exists()).toBe(true)
    expect(wrapper.find('img').exists()).toBe(false)
  })

  it('omits the media block without an image or slot', () => {
    const wrapper = mount(DetailHero, { props: { ...hero, image: '' } })
    expect(wrapper.find('[data-part="media"]').exists()).toBe(false)
  })
})
