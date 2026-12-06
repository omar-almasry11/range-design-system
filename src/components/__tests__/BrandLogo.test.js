import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BrandLogo from '../BrandLogo.vue'

describe('BrandLogo', () => {
  it('defaults to the Range wordmark in the primary fill', () => {
    const svg = mount(BrandLogo).get('svg')
    expect(svg.attributes('viewBox')).toBe('0 0 430.41901 136.99999')
    expect(svg.attributes('role')).toBe('img')
    expect(svg.attributes('aria-label')).toBe('Range')
    expect(svg.classes()).toContain('fill-primary')
    expect(svg.findAll('path')).toHaveLength(1)
  })

  it('switches to a white fill when inverted', () => {
    const svg = mount(BrandLogo, { props: { inverted: true } }).get('svg')
    expect(svg.classes()).toContain('fill-white')
    expect(svg.classes()).not.toContain('fill-primary')
  })

  it.each([
    ['by-ensemble', '0 0 102 18', 'by Ensemble', 1],
    ['ensemble', '0 0 73 15', 'Ensemble', 4],
    ['ensemble-exclusive-seal', '0 0 636 900', 'Ensemble Exclusive', 22],
  ])('draws the %s mark', (mark, viewBox, label, pathCount) => {
    const svg = mount(BrandLogo, { props: { mark } }).get('svg')
    expect(svg.attributes('viewBox')).toBe(viewBox)
    expect(svg.attributes('aria-label')).toBe(label)
    expect(svg.findAll('path')).toHaveLength(pathCount)
  })

  it('keeps the seal artwork colours and ignores inverted', () => {
    const svg = mount(BrandLogo, {
      props: { mark: 'ensemble-exclusive-seal', inverted: true },
    }).get('svg')
    expect(svg.classes()).not.toContain('fill-white')
    expect(svg.findAll('path')[0].attributes('fill')).toBe('black')
  })

  it('hides from assistive tech when decorative', () => {
    const svg = mount(BrandLogo, { props: { decorative: true } }).get('svg')
    expect(svg.attributes('aria-hidden')).toBe('true')
    expect(svg.attributes('role')).toBeUndefined()
    expect(svg.attributes('aria-label')).toBeUndefined()
  })
})
