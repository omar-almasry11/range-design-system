// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ArticleOpener from '../ArticleOpener.vue'

const base = {
  title: 'Five Days on the Coast',
  eyebrow: 'Adventure',
  description: '<p>A slow road trip south.</p>',
  authors: [
    { name: 'Range Editors', href: '/authors/range-editors' },
    { name: 'Guest Writer', href: '/authors/guest-writer' },
  ],
  date: 'March 4, 2025',
  image: 'https://example.com/lead.jpg',
  imageAlt: 'Lead image',
}

describe('ArticleOpener', () => {
  it('renders the story opener with an h1, byline and share bar', () => {
    const wrapper = mount(ArticleOpener, { props: base })

    expect(wrapper.get('h1').text()).toBe('Five Days on the Coast')
    expect(wrapper.get('h1').attributes('style')).toContain('max-width: 860px')
    expect(wrapper.get('[data-part="description"]').html()).toContain(
      '<p>A slow road trip south.</p>',
    )

    const byline = wrapper.get('[data-part="byline"]')
    expect(byline.text()).toMatch(
      /By\s+Range Editors\s+and\s+Guest Writer\s+\|\s+March 4, 2025/,
    )
    const links = byline.findAll('a')
    expect(links.map((a) => a.attributes('href'))).toEqual([
      '/authors/range-editors',
      '/authors/guest-writer',
    ])

    expect(wrapper.get('img').attributes('alt')).toBe('Lead image')
    expect(wrapper.find('[data-part="share"]').exists()).toBe(true)
  })

  it('drops the share bar for listicles', () => {
    const wrapper = mount(ArticleOpener, {
      props: { ...base, variant: 'listicle' },
    })
    expect(wrapper.find('[data-part="share"]').exists()).toBe(false)
  })

  it('omits empty eyebrow, byline and image', () => {
    const wrapper = mount(ArticleOpener, {
      props: { title: 'Untitled', eyebrow: ' ' },
    })
    expect(
      wrapper.findAll('[data-part="partner"], [data-part="eyebrow"]'),
    ).toHaveLength(0)
    expect(wrapper.find('[data-part="byline"]').exists()).toBe(false)
    expect(wrapper.find('img').exists()).toBe(false)
  })

  it('renders the partner mark for partner-integrated content', () => {
    const wrapper = mount(ArticleOpener, {
      props: { ...base, partnerName: 'Partner Co' },
    })
    const eyebrows = wrapper.findAll(
      '[data-part="partner"], [data-part="eyebrow"]',
    )
    expect(eyebrows).toHaveLength(2)
    expect(eyebrows[0].text()).toContain('Partner Co')
  })

  it('renders the offer variant as eyebrow + title over a gallery', () => {
    const wrapper = mount(ArticleOpener, {
      props: { ...base, variant: 'offer', eyebrow: 'Manabí, Ecuador' },
      slots: { breadcrumbs: '<nav class="crumbs">Home / Offers</nav>' },
    })

    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe('Manabí, Ecuador')
    expect(wrapper.get('h1').text()).toBe('Five Days on the Coast')
    expect(wrapper.find('.crumbs').exists()).toBe(true)
    // Story-only parts are not rendered for offers.
    expect(wrapper.find('[data-part="byline"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="share"]').exists()).toBe(false)
    expect(wrapper.find('img').attributes('alt')).toBe('Lead image')
  })
})
