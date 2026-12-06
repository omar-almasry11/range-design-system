import { describe, it, expect, vi } from 'vitest'

// Vitest hands back an empty string for a CSS file, even with `?raw`, so give
// tokens.ts the file's real text.
vi.mock('../../../css/tokens.css?raw', async () => {
  const { readFileSync } = await import('node:fs')
  const { join } = await import('node:path')
  return {
    default: readFileSync(
      join(__dirname, '../../../css/tokens.css'),
      'utf8',
    ),
  }
})

import {
  breakpoints,
  colourGroups,
  containers,
  declaredTokens,
  durations,
  easings,
  radii,
  shadows,
  spacingOther,
  spacingScale,
  tokenValue,
  typeGroups,
  typeRecipe,
} from '../tokens'

/**
 * The Foundations pages are the place to look a token up, so they must list
 * exactly what src/css/tokens.css declares. Adding, renaming or
 * removing a token there fails here until foundations/tokens.ts follows.
 */
describe('Foundations pages cover tokens.css', () => {
  const sorted = (names: string[]) => [...names].sort()

  it('documents every colour', () => {
    const documented = colourGroups.flatMap((g) => g.tokens.map((t) => t.name))
    expect(sorted(documented)).toEqual(sorted(declaredTokens('color-')))
  })

  it('documents every type style', () => {
    const documented = typeGroups.flatMap((g) => g.styles.map((s) => s.name))
    expect(sorted(documented)).toEqual(
      sorted(declaredTokens('type-').map((n) => `type-${n}`)),
    )
  })

  it('documents every spacing token', () => {
    const documented = [...spacingScale, ...spacingOther].map(([name]) => name)
    expect(sorted(documented)).toEqual(sorted(declaredTokens('spacing-')))
  })

  it('documents every content width, breakpoint, radius and shadow', () => {
    expect(sorted(containers.map(([n]) => n))).toEqual(
      sorted(declaredTokens('container-')),
    )
    expect(sorted(breakpoints.map(([n]) => n))).toEqual(
      sorted(declaredTokens('breakpoint-')),
    )
    expect(sorted(radii.map(([n]) => n))).toEqual(
      sorted(declaredTokens('radius-')),
    )
    expect(sorted(shadows.map(([n]) => n))).toEqual(
      sorted(declaredTokens('shadow-')),
    )
  })

  it('documents every duration and easing curve', () => {
    expect(sorted(durations.map(([n]) => n))).toEqual(
      sorted(declaredTokens('transition-duration-')),
    )
    expect(sorted(easings.map(([n]) => n))).toEqual(
      sorted(declaredTokens('ease-')),
    )
  })

  it('reads values and type recipes from the token file', () => {
    expect(tokenValue('color-primary')).toBe('#020617')
    expect(typeRecipe('type-heading-1')).toEqual({
      font: 'Fields Regular',
      weight: '400',
      lineHeight: '1',
      letterSpacing: '0',
      size: '32 → 48',
    })
    expect(typeRecipe('type-caption-1').letterSpacing).toBe('18%')
    expect(typeRecipe('type-subtitle-3').font).toBe('Gibson Book')
  })
})
