// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TestimonialsCarousel from '../TestimonialsCarousel.vue'

const item = (n) => ({
  eyebrow: `Place ${n}`,
  title: `<em>Title ${n}</em>`,
  content: `Content ${n}`,
  author: `Author ${n}`,
})

describe('TestimonialsCarousel', () => {
  it('shows each testimonial with its position and arrows', () => {
    const wrapper = mount(TestimonialsCarousel, {
      props: { items: [item(1), item(2)] },
    })
    expect(wrapper.get('h3').text()).toBe('TESTIMONIALS')
    expect(wrapper.findAll('.hs-carousel-slide')).toHaveLength(2)
    expect(wrapper.html()).toContain('<em>Title 1</em>')
    expect(wrapper.text()).toContain('Author 2')
    expect(wrapper.text()).toContain('2 of 2')
    expect(wrapper.find('.hs-carousel-next').exists()).toBe(true)
  })

  it('has no arrows and a singular label for one', () => {
    const wrapper = mount(TestimonialsCarousel, { props: { items: [item(1)] } })
    expect(wrapper.get('h3').text()).toBe('TESTIMONIAL')
    expect(wrapper.find('.hs-carousel-next').exists()).toBe(false)
  })
})
