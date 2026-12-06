import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Storybook is organised by what a component is for (see "Storybook
 * catalogue" in docs/design-system.md). A story's title is
 * `<Category>/<ComponentName>`, or `Features/<Area>/<ComponentName>`, with
 * the component's file name as the last part, so a component is found by the
 * name it is imported by.
 */
const CATEGORIES = [
  'Action',
  'Container',
  'Content',
  'Feedback & Status',
  'Form Controls',
  'Forms',
  'Hero & Opener',
  'Layout',
  'Media',
  'Navigation',
  'Overlay',
  'Features',
]

const root = join(__dirname, '..', '..')
const preview = readFileSync(
  join(root, '..', '..', '.storybook', 'preview.ts'),
  'utf8',
)

const stories = readdirSync(root)
  .filter((file) => file.endsWith('.stories.ts'))
  .map((file) => ({
    component: file.replace('.stories.ts', ''),
    title:
      // The meta's title: sample data above it may have a `title` of its own.
      readFileSync(join(root, file), 'utf8').match(
        /const meta[^]*?^\s*title: '([^']+)'/m,
      )?.[1] ?? '',
  }))

describe('Storybook catalogue', () => {
  it('finds the stories', () => {
    expect(stories.length).toBeGreaterThan(70)
  })

  it.each(stories)('$component is filed as <Category>/$component', (story) => {
    const parts = story.title.split('/')
    expect(CATEGORIES).toContain(parts[0])
    expect(parts.at(-1)).toBe(story.component)
    expect(parts.length).toBe(parts[0] === 'Features' ? 3 : 2)
  })

  it('lists every category in the sidebar order', () => {
    for (const category of [...CATEGORIES, 'Getting Started', 'Foundations']) {
      expect(preview).toContain(`'${category}',`)
    }
  })
})
