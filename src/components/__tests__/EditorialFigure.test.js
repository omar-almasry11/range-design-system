import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import EditorialFigure from '../EditorialFigure.vue'
import FigureBlock from '../FigureBlock.vue'

const props = {
  image: 'https://example.com/a.jpg',
  alt: 'Rooftops',
  caption: 'Dusk',
  credits: 'Guide',
}

describe('EditorialFigure', () => {
  it('renders nothing without an image', () => {
    expect(mount(EditorialFigure).find('figure').exists()).toBe(false)
  })

  it('passes the image through to FigureBlock', () => {
    const wrapper = mount(EditorialFigure, { props })
    const figure = wrapper.getComponent(FigureBlock)
    expect(figure.props()).toMatchObject({
      image: props.image,
      alt: 'Rooftops',
      caption: 'Dusk',
      credits: 'Guide',
      priority: false,
    })
    expect(wrapper.get('img').attributes('alt')).toBe('Rooftops')
  })

  it('defaults to wide and honours variant', () => {
    const measure = (variant) =>
      mount(EditorialFigure, {
        props: variant ? { ...props, variant } : props,
      }).element.firstElementChild.className
    expect(measure()).toContain('scr-1024:max-w-[min(75%,1300px)]')
    expect(measure('narrow')).toContain('scr-1024:max-w-article')
    expect(measure('square')).toContain('scr-1024:max-w-article')
    expect(measure('inset')).toContain('scr-1024:px-[107px]')
    expect(
      mount(EditorialFigure, {
        props: { ...props, variant: 'square' },
      }).classes(),
    ).toContain('[&_img]:aspect-square')
  })
})
