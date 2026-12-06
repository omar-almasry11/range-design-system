import type { Page } from '@playwright/test'

export const STORYBOOK_URL =
  process.env.VISUAL_STORYBOOK_URL ?? 'http://localhost:6006'

/**
 * Hidden in every screenshot: local-only tooling that changes on every
 * request (Laravel Debugbar's timings, Inertia devtools).
 */
const HIDE_CSS = `
  .phpdebugbar, .phpdebugbar-openhandler, .phpdebugbar-openhandler-overlay,
  [data-inertia-devtools] { display: none !important; }
`

/**
 * No scrollbars, from the first paint. A scrollbar that shows up during
 * loading takes 15px from the page, and the site's JavaScript breakpoint
 * check (UIstore) then sometimes picks the smaller layout: the same page
 * came out with different side padding from one run to the next.
 */
const NO_SCROLLBAR_CSS = `
  html { scrollbar-width: none; }
  ::-webkit-scrollbar { display: none; }
`

/**
 * Call before page.goto: makes the page's own randomness (and the time)
 * repeatable.
 * Math.random becomes seeded (the offers list shuffles its cards, the 404
 * page picks a random photo), so every run gets the same "random" order.
 *
 * Each source file gets its own sequence, seeded from its path: with one
 * shared sequence, the offers shuffle would depend on how many other
 * components happened to call Math.random first, which varies with load
 * order. Randomness on the server (the advisor slider) is masked instead,
 * in the page tests.
 */
/**
 * Typekit responses (the kit's CSS and the font files), kept for the life of
 * a test worker. With the HTTP cache off, hundreds of story loads fetched
 * the same files in parallel and some failed, so a screenshot now and then
 * showed a fallback font.
 */
const typekitCache = new Map<
  string,
  { status: number; headers: Record<string, string>; body: Buffer }
>()

async function serveTypekitFromCache(page: Page) {
  await page.route(/typekit\.net/, async (route) => {
    const url = route.request().url()
    let hit = typekitCache.get(url)
    for (let attempt = 0; !hit && attempt < 3; attempt++) {
      try {
        const response = await route.fetch()
        if (response.ok()) {
          hit = {
            status: response.status(),
            headers: response.headers(),
            body: await response.body(),
          }
          typekitCache.set(url, hit)
        }
      } catch {
        // Try again.
      }
    }
    if (hit) await route.fulfill(hit)
    else await route.abort()
  })
}

export async function prepare(page: Page) {
  await serveTypekitFromCache(page)
  // No HTTP cache: with responsive images (srcset), Chrome reuses a larger
  // candidate it already has, so after loading a page at desktop width the
  // same page at mobile showed a logo at 125, 153 or 192px depending on what
  // was cached. Each load now picks its image afresh.
  // A fixed "now": countdowns (the awards state band) show the same time
  // on every run. Timers still run; Date just doesn't move.
  await page.clock.setFixedTime(new Date('2026-12-01T12:00:00Z'))
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
  await page.addInitScript((css) => {
    const style = document.createElement('style')
    style.textContent = css
    document.documentElement.appendChild(style)
  }, NO_SCROLLBAR_CSS)
  await page.addInitScript(() => {
    const seeds = new Map<string, number>()
    const hash = (text: string) => {
      let h = 2166136261
      for (let i = 0; i < text.length; i++) {
        h = Math.imul(h ^ text.charCodeAt(i), 16777619)
      }
      return h | 0
    }
    Math.random = () => {
      // The caller's file, without the origin, query string or line number.
      const frame = new Error().stack?.split('\n')[2] ?? ''
      const file = frame.replace(/^.*?\/\/[^/]+/, '').replace(/[?:].*$/, '')
      let seed = seeds.get(file) ?? hash(file)
      // mulberry32
      seed = (seed + 0x6d2b79f5) | 0
      seeds.set(file, seed)
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
  })
}

/**
 * Get a page into a state that looks the same on every run: lazy images
 * loaded, fonts in, layout settled, back at the top.
 */
export async function settle(
  page: Page,
  { scroll = false, hide = [] as string[], quietMs = 1000 } = {},
) {
  // The site loads each section's code after the page's load event, so wait
  // for those requests and for the page to stop growing.
  await page
    .waitForLoadState('networkidle', { timeout: 15_000 })
    .catch(() => {})
  await waitForStableHeight(page, quietMs)
  await page.addStyleTag({
    content:
      HIDE_CSS +
      (hide.length ? `${hide.join(', ')} { display: none !important; }` : ''),
  })
  // Lazy images below the fold wouldn't load in a full-page screenshot.
  await page.evaluate(() => {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      ;(img as HTMLImageElement).loading = 'eager'
    })
  })
  if (scroll) {
    // Sections that mount or load when scrolled into view.
    await page.evaluate(async () => {
      const step = window.innerHeight
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 120))
      }
      window.scrollTo(0, 0)
    })
    await page
      .waitForLoadState('networkidle', { timeout: 15_000 })
      .catch(() => {})
  }
  await page.evaluate(() => document.fonts.ready)
  // fonts.ready can resolve before a face is requested, or after one failed
  // (Typekit, no HTTP cache), and the screenshot then shows a fallback font.
  // Load every face the text uses and wait until all are in; if one never
  // arrives the test fails rather than recording the wrong font.
  await page.waitForFunction(
    async () => {
      const faces = new Set<string>()
      const families = new Set<string>()
      for (const el of document.querySelectorAll('body *')) {
        const hasText = Array.from(el.childNodes).some(
          (n) => n.nodeType === 3 && n.textContent?.trim(),
        )
        if (!hasText && !(el as HTMLInputElement).placeholder) continue
        const c = getComputedStyle(el)
        faces.add(`${c.fontStyle} ${c.fontWeight} 16px ${c.fontFamily}`)
        families.add(c.fontFamily.split(',')[0].replace(/["']/g, '').trim())
      }
      // check() is also true when a family has no faces at all, which is
      // what a failed Typekit stylesheet looks like: require the web fonts.
      const loaded = new Set(
        Array.from(document.fonts)
          .filter((f) => f.status === 'loaded')
          .map((f) => f.family.replace(/["']/g, '')),
      )
      await Promise.all(
        [...faces].map((face) => document.fonts.load(face).catch(() => [])),
      )
      const webFonts = ['canada-type-gibson', 'fields']
      // A face that failed to download counts as ready to check(): fail.
      const failed = Array.from(document.fonts).some(
        (f) =>
          f.status === 'error' &&
          webFonts.includes(f.family.replace(/["']/g, '')),
      )
      if (failed) return false
      return (
        [...families]
          .filter((family) => webFonts.includes(family))
          .every((family) => loaded.has(family)) &&
        [...faces].every((face) => document.fonts.check(face))
      )
    },
    undefined,
    { timeout: 20_000, polling: 500 },
  )
  await page
    .waitForFunction(
      () =>
        Array.from(document.images).every(
          (img) => img.complete && (img.naturalWidth > 0 || !img.currentSrc),
        ),
      undefined,
      { timeout: 15_000 },
    )
    // A broken image shouldn't block the test; the screenshot shows it.
    .catch(() => {})
  await waitForStableHeight(page, quietMs)
}

/** Wait until the page's height hasn't changed for `quietMs` (max 15s). */
async function waitForStableHeight(page: Page, quietMs: number) {
  await page
    .waitForFunction(
      (quiet) => {
        const w = window as unknown as { __h?: number; __since?: number }
        const h = document.documentElement.scrollHeight
        const now = performance.now()
        if (h !== w.__h) {
          w.__h = h
          w.__since = now
          return false
        }
        return now - (w.__since ?? now) > quiet
      },
      quietMs,
      { polling: 100, timeout: 15_000 },
    )
    .catch(() => {})
}
