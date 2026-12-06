// @vitest-environment happy-dom
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProseBlock from '../ProseBlock.vue'

describe('ProseBlock', () => {
  it('renders the title and body as HTML', () => {
    const wrapper = mount(ProseBlock, {
      props: { title: 'Food &amp; Wine', body: '<p>One <em>two</em></p>' },
    })
    expect(wrapper.get('h2').text()).toBe('Food & Wine')
    expect(wrapper.get('[data-part="body"] em').text()).toBe('two')
  })

  it('leaves the heading out without a title and honours headingLevel', () => {
    expect(
      mount(ProseBlock, { props: { body: '<p>x</p>' } })
        .find('h2')
        .exists(),
    ).toBe(false)
    expect(
      mount(ProseBlock, {
        props: { title: 'T', headingLevel: 'h3' },
      })
        .find('h3')
        .exists(),
    ).toBe(true)
  })

  it('sets the variant and measure on the inner column', () => {
    const inner = (props) =>
      mount(ProseBlock, { props }).element.firstElementChild.className
    expect(inner({ variant: 'offer' })).toContain('scr-1024:gap-sp-ml')
    expect(inner({ variant: 'offer' })).toContain('scr-1024:max-w-article')
    expect(inner({ measure: 'container' })).not.toContain(
      'scr-1024:max-w-article',
    )
  })
})
