import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildEntries } from '../componentIndex'

/**
 * Getting Started/Component index lists what the files say. Built here from
 * the same files, read from disk.
 */
const root = join(__dirname, '..', '..')
const storyFiles = Object.fromEntries(
  readdirSync(root)
    .filter((file) => file.endsWith('.stories.ts'))
    .map((file) => [`../${file}`, readFileSync(join(root, file), 'utf8')]),
)
const entries = buildEntries(
  storyFiles,
  readdirSync(join(root, '__tests__')).map((file) => `../__tests__/${file}`),
)

describe('Component index', () => {
  it('lists every component that has stories', () => {
    expect(entries.length).toBe(Object.keys(storyFiles).length)
    expect(entries.length).toBeGreaterThan(70)
  })

  it('gives each one a category, a link and at least one variant', () => {
    for (const entry of entries) {
      expect(entry.category, entry.name).not.toBe('')
      expect(entry.href, entry.name).toMatch(/--[a-z0-9-]+$/)
      expect(entry.variants, entry.name).toBeGreaterThan(0)
    }
  })

  it('reads a component from its files', () => {
    expect(entries.find((entry) => entry.name === 'CtaButton')).toMatchObject({
      category: 'Action',
      href: './?path=/docs/action-ctabutton--docs',
      tested: false,
    })
    expect(entries.find((entry) => entry.name === 'CtaBanner')?.tested).toBe(
      true,
    )
  })
})
