// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProfileBio from '../ProfileBio.vue'
import SocialFollowLinks from '../SocialFollowLinks.vue'

const person = {
  name: 'Range Contributor',
  image: 'https://example.com/portrait.jpg',
  location: 'Quito, Ecuador',
  description: '<p>Writes about the Andes.</p>',
}

describe('ProfileBio', () => {
  it('renders the author header with socials and an About block', () => {
    const wrapper = mount(ProfileBio, {
      props: {
        ...person,
        socialLinks: [{ platform: 'instagram', href: 'https://instagram.com' }],
      },
    })

    expect(wrapper.element.tagName).toBe('SECTION')
    expect(wrapper.get('h1').text()).toBe('Range Contributor')
    expect(wrapper.get('img').attributes('alt')).toBe('Range Contributor')
    expect(wrapper.get('[data-part="location"]').text()).toBe('Quito, Ecuador')

    const social = wrapper.getComponent(SocialFollowLinks).get('a')
    expect(social.attributes('href')).toBe('https://instagram.com')
    expect(social.attributes('target')).toBe('_blank')
    // Only the networks passed in — no fallback to Range's own accounts.
    expect(wrapper.getComponent(SocialFollowLinks).findAll('a')).toHaveLength(1)
    // A link, not a link nested in a <button>.
    expect(wrapper.find('button').exists()).toBe(false)

    expect(wrapper.get('h3').text()).toBe('About')
    expect(wrapper.html()).toContain('<p>Writes about the Andes.</p>')
  })

  it('hides the About block without a description', () => {
    const wrapper = mount(ProfileBio, {
      props: { ...person, description: '' },
    })
    expect(wrapper.find('h3').exists()).toBe(false)
  })

  it('renders the advisor banner, meta lines and actions slot', () => {
    const wrapper = mount(ProfileBio, {
      props: {
        ...person,
        variant: 'advisor',
        description: '',
        organization: 'Sample Agency',
        location: 'Ontario, Canada',
        bannerImage: 'https://example.com/banner.jpg',
      },
      slots: { actions: '<button class="cta">Connect with me</button>' },
    })

    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.get('[data-part="banner"]').attributes('src')).toBe(
      'https://example.com/banner.jpg',
    )
    expect(wrapper.get('[data-part="organization"]').text()).toBe(
      'Sample Agency',
    )
    expect(wrapper.get('[data-part="location"]').text()).toBe('Ontario, Canada')
    expect(wrapper.get('.cta').text()).toBe('Connect with me')
    expect(wrapper.get('h1').text()).toBe('Range Contributor')
  })

  it('renders the insider block with a default eyebrow and h2', () => {
    const wrapper = mount(ProfileBio, {
      props: { ...person, variant: 'insider' },
    })

    expect(wrapper.element.tagName).toBe('SECTION')
    expect(wrapper.get('[data-part="eyebrow"]').text()).toBe('Our Insider')
    expect(wrapper.get('h2').text()).toBe('Range Contributor')
    expect(wrapper.find('h1').exists()).toBe(false)
    expect(wrapper.get('[data-part="description"]').html()).toContain(
      'Writes about the Andes.',
    )
    // Insider bio stays inline: no About block.
    expect(wrapper.find('h3').exists()).toBe(false)
  })

  it('honours headingLevel', () => {
    const wrapper = mount(ProfileBio, {
      props: { ...person, headingLevel: 'h2' },
    })
    expect(wrapper.get('h2').text()).toBe('Range Contributor')
  })
})
