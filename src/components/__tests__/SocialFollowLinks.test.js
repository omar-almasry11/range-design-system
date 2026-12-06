import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SocialFollowLinks from '../SocialFollowLinks.vue'

const links = (wrapper) => wrapper.findAll('a')

describe('SocialFollowLinks', () => {
  it("renders Range's five footer accounts by default, opening in new tabs", () => {
    const anchors = links(mount(SocialFollowLinks))
    expect(anchors.map((a) => a.attributes('href'))).toEqual([
      'https://www.facebook.com/p/Range-by-Ensemble-61552552393045',
      'https://www.instagram.com/rangebyensemble/',
      'https://ca.pinterest.com/rangebyensemble/',
      'https://www.tiktok.com/@rangebyensemble',
      'https://www.youtube.com/@Range_by_Ensemble',
    ])
    expect(anchors[0].attributes('target')).toBe('_blank')
    expect(anchors[0].attributes('aria-label')).toBe(
      'Range on Facebook (opens in a new tab)',
    )
  })

  it('respects the requested networks and order', () => {
    const anchors = links(
      mount(SocialFollowLinks, {
        props: { networks: ['instagram', 'facebook'] },
      }),
    )
    expect(anchors).toHaveLength(2)
    expect(anchors[0].attributes('href')).toContain('instagram.com')
    expect(anchors[1].attributes('href')).toContain('facebook.com')
  })

  it('skips networks without a URL and uses custom URLs and labels', () => {
    const noX = links(mount(SocialFollowLinks, { props: { networks: ['x'] } }))
    expect(noX).toHaveLength(0)

    const anchors = links(
      mount(SocialFollowLinks, {
        props: {
          networks: ['x', 'instagram'],
          urls: { x: 'https://x.com/someone', instagram: 'https://ig.example' },
          labels: { x: 'Writer on X' },
        },
      }),
    )
    expect(anchors[0].attributes('href')).toBe('https://x.com/someone')
    expect(anchors[0].attributes('aria-label')).toBe(
      'Writer on X (opens in a new tab)',
    )
    expect(anchors[1].attributes('aria-label')).toBe(
      'Instagram (opens in a new tab)',
    )
  })

  it('passes inverted through and applies the spacing modifier', () => {
    const wrapper = mount(SocialFollowLinks, {
      props: { inverted: true, spacing: 'm', networks: ['facebook'] },
    })
    expect(wrapper.classes()).toContain('gap-sp-m')
    expect(wrapper.get('a').classes()).toContain('bg-primary')
  })
})
