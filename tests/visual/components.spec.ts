import { expect, test } from '@playwright/test'
import { prepare, settle, STORYBOOK_URL } from './helpers'

/**
 * One screenshot per Storybook story (design system and Foundations), at
 * the project's width. The story list comes from the running Storybook, so
 * new stories are picked up automatically; their first run records them.
 *
 *   npm run visual -- --project=components-desktop
 *   npm run visual -- --project=components-desktop -g "Image Card"
 */
interface IndexEntry {
  id: string
  title: string
  name: string
  type: 'story' | 'docs'
}

async function loadStories(): Promise<IndexEntry[]> {
  try {
    const res = await fetch(`${STORYBOOK_URL}/index.json`)
    const index = (await res.json()) as { entries: Record<string, IndexEntry> }
    return Object.values(index.entries).filter((e) => e.type === 'story')
  } catch {
    throw new Error(
      `Storybook isn't running at ${STORYBOOK_URL}. Start it with \`npm run storybook\`.`,
    )
  }
}

const stories = await loadStories()

for (const story of stories) {
  test(`${story.title} › ${story.name}`, async ({ page }) => {
    await prepare(page)
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=${story.id}&viewMode=story`,
      { waitUntil: 'load' },
    )
    // Storybook puts the story in #storybook-root once it has rendered.
    const root = page.locator('#storybook-root')
    await root.waitFor({ state: 'attached' })
    await page.waitForFunction(
      () => document.querySelector('#storybook-root')?.childElementCount,
    )
    // Stories have no server round trips; a shorter quiet period is enough.
    await settle(page, { quietMs: 300 })

    await expect(page).toHaveScreenshot(`${story.id}.png`, {
      fullPage: true,
      // Embedded players and forms load third-party content that varies.
      mask: [page.locator('iframe')],
    })
  })
}
