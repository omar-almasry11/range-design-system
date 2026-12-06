import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AwardList from '../AwardList.vue'
import NewTabIndicator from '../NewTabIndicator.vue'
import AwardYearSection from '../AwardYearSection.vue'
import AwardsCarousel from '../AwardsCarousel.vue'

const award = (id, extra = {}) => ({ id, title: `Award ${id}`, ...extra })

const slide = (id, extra = {}) => ({
  id,
  title: `Slide ${id}`,
  awardLevel: 'Bronze Award',
  year: '2026',
  imageUrl: '',
  awards: [award(`${id}-win`)],
  ...extra,
})

describe('AwardList', () => {
  it('renders level, title and tag in the full variant', () => {
    const wrapper = mount(AwardList, {
      props: { awards: [award('1', { level: 'Gold', tag: 'Vol. 10' })] },
    })

    expect(wrapper.find('[data-part="level"]').text()).toBe('Gold')
    expect(wrapper.find('[data-part="title"]').text()).toBe('Award 1')
    expect(wrapper.find('[data-part="tag"]').text()).toBe('Vol. 10')
  })

  // Every field but the title is optional in Contentful.
  it('keeps the title column aligned when a row has no level or tag', () => {
    const wrapper = mount(AwardList, { props: { awards: [award('1')] } })

    expect(wrapper.find('[data-part="level"]').text()).toBe('')
    expect(wrapper.find('[data-part="level"]').attributes('aria-hidden')).toBe(
      'true',
    )
    expect(wrapper.find('[data-part="tag"]').exists()).toBe(false)
  })

  it('opens a source link in a new tab and says so to screen readers', () => {
    const wrapper = mount(AwardList, {
      props: {
        awards: [award('1', { link: 'https://www.natja.org/awards/' })],
      },
    })

    const link = wrapper.get('a')
    expect(link.attributes('href')).toBe('https://www.natja.org/awards/')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
    expect(link.text()).toContain('(opens in a new tab)')
    expect(
      link.findComponent(NewTabIndicator).find('svg').attributes('aria-hidden'),
    ).toBe('true')
  })

  it('shows no new-tab icon on rows without a link', () => {
    const wrapper = mount(AwardList, { props: { awards: [award('1')] } })

    expect(wrapper.findComponent(NewTabIndicator).exists()).toBe(false)
  })

  it('puts the tag after the award text in the compact variant', () => {
    const wrapper = mount(AwardList, {
      props: {
        awards: [award('1', { level: 'Gold', tag: 'Vol. 10' })],
        variant: 'compact',
      },
    })

    expect(wrapper.find('[data-part="level"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="tag"]').exists()).toBe(false)
    expect(wrapper.find('[data-part="title"]').text()).toBe('Award 1, Vol. 10')
  })

  it('renders nothing without awards', () => {
    expect(mount(AwardList).html()).not.toContain('<ul')
  })
})

describe('AwardYearSection', () => {
  const year = (awardCount) => ({
    year: '2026',
    awardCount,
    organizations: [
      {
        id: 'natja',
        name: 'NATJA',
        description: 'About NATJA',
        awards: [award('1')],
      },
    ],
  })

  it('labels the year with its award count', () => {
    const wrapper = mount(AwardYearSection, { props: { year: year(12) } })

    expect(wrapper.find('[data-part="count"]').text()).toBe('12 awards')
    expect(wrapper.get('h2').text()).toBe('2026')
    expect(wrapper.get('h3').text()).toBe('NATJA')
    expect(wrapper.get('h3').find('a').exists()).toBe(false)
  })

  it('links the organization name when it has a link', () => {
    const linked = year(1)
    linked.organizations[0].link = 'https://www.natja.org/awards/'
    const wrapper = mount(AwardYearSection, { props: { year: linked } })

    const link = wrapper.get('h3 a')
    expect(link.attributes('href')).toBe('https://www.natja.org/awards/')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.text()).toContain('NATJA')
  })

  it('uses the singular for one award', () => {
    const wrapper = mount(AwardYearSection, { props: { year: year(1) } })

    expect(wrapper.find('[data-part="count"]').text()).toBe('1 award')
  })

  it('passes the sticky offset through as a CSS variable', () => {
    const wrapper = mount(AwardYearSection, {
      props: { year: year(1), stickyTop: '134px' },
    })

    expect(wrapper.get('section').attributes('style')).toContain(
      '--award-year-sticky-top: 134px',
    )
  })
})

describe('AwardsCarousel', () => {
  const three = [slide('a'), slide('b'), slide('c')]

  it('shows the first slide with its level and year above the title', () => {
    const wrapper = mount(AwardsCarousel, { props: { slides: three } })

    expect(wrapper.find('[data-part="eyebrow"]').text()).toBe(
      'Bronze Award · 2026',
    )
    expect(wrapper.get('h2').text()).toBe('Slide a')
    expect(wrapper.find('[data-part="counter"]').text()).toContain('01 / 03')
  })

  it('moves forward and back, wrapping at both ends', async () => {
    const wrapper = mount(AwardsCarousel, { props: { slides: three } })
    const [prev, next] = wrapper.findAll('button')

    await prev.trigger('click')
    expect(wrapper.find('[data-part="counter"]').text()).toContain('03 / 03')

    await next.trigger('click')
    await next.trigger('click')
    expect(wrapper.find('[data-part="counter"]').text()).toContain('02 / 03')
    expect(wrapper.findAll('[data-part="bar"].bg-primary')).toHaveLength(1)
  })

  it('links the slide title when the slide has a link', () => {
    const wrapper = mount(AwardsCarousel, {
      props: {
        slides: [slide('a', { link: 'https://www.natja.org/awards/' })],
      },
    })

    expect(wrapper.get('h2 a').attributes('href')).toBe(
      'https://www.natja.org/awards/',
    )
  })

  // All slides share one grid cell so the carousel never changes height.
  it('renders every slide and hides all but the current one', async () => {
    const wrapper = mount(AwardsCarousel, { props: { slides: three } })
    const hidden = () =>
      wrapper
        .findAll('[data-part="copy"]')
        .map((el) => el.attributes('aria-hidden') === 'true')

    expect(wrapper.findAll('[data-part="copy"]')).toHaveLength(3)
    expect(hidden()).toEqual([false, true, true])
    expect(
      wrapper.findAll('[data-part="copy"]')[1].attributes('inert'),
    ).toBeDefined()

    await wrapper.findAll('button')[1].trigger('click')
    expect(hidden()).toEqual([true, false, true])
  })

  it('changes the image with the slide', async () => {
    const slides = [
      slide('a', { imageUrl: 'https://example.com/a.jpg' }),
      slide('b', { imageUrl: 'https://example.com/b.jpg' }),
    ]
    const wrapper = mount(AwardsCarousel, { props: { slides } })
    const activeSrc = () =>
      wrapper
        .get('[data-part="frame"]:not([aria-hidden]) img')
        .attributes('src')

    expect(activeSrc()).toContain('a.jpg')

    await wrapper.findAll('button')[1].trigger('click')
    expect(activeSrc()).toContain('b.jpg')
    expect(
      wrapper.findAll('[data-part="frame"]')[0].attributes('aria-hidden'),
    ).toBe('true')
  })

  it('falls back to the first image for a slide without one', async () => {
    const slides = [
      slide('a', { imageUrl: 'https://example.com/a.jpg' }),
      slide('b'),
    ]
    const wrapper = mount(AwardsCarousel, { props: { slides } })

    await wrapper.findAll('button')[1].trigger('click')
    expect(
      wrapper
        .get('[data-part="frame"]:not([aria-hidden]) img')
        .attributes('src'),
    ).toContain('a.jpg')
  })

  it('gives LCP priority to the first image only', () => {
    const slides = [
      slide('a', { imageUrl: 'https://example.com/a.jpg' }),
      slide('b', { imageUrl: 'https://example.com/b.jpg' }),
    ]
    const wrapper = mount(AwardsCarousel, { props: { slides, priority: true } })

    expect(
      wrapper.findAll('img').map((img) => img.attributes('loading')),
    ).toEqual(['eager', 'lazy'])
  })

  it('hides the controls when there is only one slide', () => {
    const wrapper = mount(AwardsCarousel, { props: { slides: [slide('a')] } })

    expect(wrapper.find('[data-part="controls"]').exists()).toBe(false)
    expect(
      wrapper.get('section').attributes('aria-roledescription'),
    ).toBeUndefined()
  })

  it('leaves out the eyebrow when level and year are missing', () => {
    const wrapper = mount(AwardsCarousel, {
      props: { slides: [slide('a', { awardLevel: null, year: null })] },
    })

    expect(wrapper.find('[data-part="eyebrow"]').exists()).toBe(false)
  })

  it('renders nothing without slides', () => {
    expect(mount(AwardsCarousel).find('section').exists()).toBe(false)
  })
})
