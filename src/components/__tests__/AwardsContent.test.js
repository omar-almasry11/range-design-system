// @vitest-environment happy-dom
import { afterEach, describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import AwardsHero from '../AwardsHero.vue'
import AwardsStateBand from '../AwardsStateBand.vue'
import AwardsIntro from '../AwardsIntro.vue'
import AwardsTimeline from '../AwardsTimeline.vue'
import AwardsCategoryCard from '../AwardsCategoryCard.vue'
import AwardsCategoryList from '../AwardsCategoryList.vue'
import AwardsFaqs from '../AwardsFaqs.vue'

afterEach(() => vi.useRealTimers())

describe('AwardsHero', () => {
  it('uses the photo as background, or the video instead', () => {
    const photo = mount(AwardsHero, {
      props: { image: 'hero.jpg', badge: 'b.svg', badgeAlt: 'Badge' },
    })
    expect(
      photo.get('[data-part="awards-hero"]').attributes('style'),
    ).toContain('hero.jpg')
    expect(photo.get('img').attributes('alt')).toBe('Badge')
    const video = mount(AwardsHero, {
      props: { image: 'hero.jpg', video: 'v.mp4' },
    })
    expect(video.get('video').attributes('src')).toBe('v.mp4')
    expect(
      video.get('[data-part="awards-hero"]').attributes('style'),
    ).toBeUndefined()
    expect(video.find('[data-part="badge"]').exists()).toBe(false)
  })
})

describe('AwardsStateBand', () => {
  it('counts down to the date', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-10-01T00:00:00Z'))
    const wrapper = mount(AwardsStateBand, {
      props: {
        title: 'Voting now open',
        countdownLabel: 'Voting closes in',
        countdownTo: '2026-10-02T01:02:03Z',
      },
    })
    const values = () =>
      wrapper.findAll('[data-part="value"]').map((v) => v.text())
    expect(values()).toEqual(['01', '01', '02', '03'])
    vi.advanceTimersByTime(1000)
    await wrapper.vm.$nextTick()
    expect(values()).toEqual(['01', '01', '02', '02'])
    expect(wrapper.text()).toContain('Voting closes in')
    wrapper.unmount()
  })

  it('shows the sparkle and the scroll button when asked, no clock without a date', () => {
    const wrapper = mount(AwardsStateBand, {
      props: {
        title: 'Winners',
        sparkle: true,
        ctaText: 'Vote',
        ctaTarget: 'x',
      },
    })
    expect(wrapper.find('[data-part="sparkle"]').exists()).toBe(true)
    expect(wrapper.get('a').attributes('href')).toBe('#x')
    expect(wrapper.find('[data-part="clock"]').exists()).toBe(false)
  })
})

describe('AwardsIntro and AwardsTimeline', () => {
  it('render the statement and numbered steps', () => {
    const intro = mount(AwardsIntro, {
      props: { title: 'Intro', bodyHtml: '<p><i>Range</i> body</p>' },
    })
    expect(intro.get('h2').text()).toBe('Intro')
    expect(intro.html()).toContain('<i>Range</i>')
    const timeline = mount(AwardsTimeline, {
      props: {
        steps: [
          { title: 'Entry', date: 'Sept', descriptionHtml: '<p>Enter</p>' },
          { title: 'Voting' },
        ],
      },
    })
    expect(
      timeline.findAll('[data-part="number"]').map((n) => n.text()),
    ).toEqual(['1', '2'])
    expect(timeline.text()).toContain('Sept')
  })
})

describe('AwardsCategoryCard / List', () => {
  const category = (id) => ({
    id,
    name: `Pillar ${id}`,
    eyebrow: 'Range Best Awards 2027',
    items: ['Best A', 'Best B'],
  })

  it('opens the first card only', () => {
    const wrapper = mount(AwardsCategoryList, {
      props: { categories: [category('1'), category('2')] },
    })
    const toggles = wrapper.findAll('[data-part="toggle"]')
    expect(toggles.map((t) => t.attributes('aria-expanded'))).toEqual([
      'true',
      'false',
    ])
  })

  it('toggles its list of categories', async () => {
    const wrapper = mount(AwardsCategoryCard, { props: category('1') })
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual([
      'Best A',
      'Best B',
    ])
    const toggle = wrapper.get('[data-part="toggle"]')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
  })
})

describe('AwardsFaqs', () => {
  it('opens the block, then each question', async () => {
    const wrapper = mount(AwardsFaqs, {
      props: {
        items: [
          { question: 'Who?', answerHtml: '<p>Anyone</p>' },
          { question: 'When?', answerHtml: '<p>Now</p>' },
        ],
      },
    })
    const [section, first] = wrapper.findAll('button')
    expect(section.attributes('aria-expanded')).toBe('false')
    await section.trigger('click')
    expect(section.attributes('aria-expanded')).toBe('true')
    await first.trigger('click')
    expect(first.attributes('aria-expanded')).toBe('true')
    expect(wrapper.findAll('[data-part="rule"]')).toHaveLength(1)
    expect(wrapper.html()).toContain('<p>Anyone</p>')
  })
})
