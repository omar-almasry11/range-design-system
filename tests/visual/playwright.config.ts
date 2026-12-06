import { defineConfig, devices } from '@playwright/test'

/**
 * Local screenshot tests: run before a change to record what things look
 * like, run again after it, and get a report of every pixel that moved.
 * See tests/visual/README.md.
 *
 * Every design-system story in Storybook (localhost:6006), at desktop and
 * mobile widths. Storybook must already be running; the tests don't start it.
 * Override the address with VISUAL_STORYBOOK_URL.
 */
const desktop = {
  ...devices['Desktop Chrome'],
  viewport: { width: 1440, height: 900 },
}
// Figma's mobile frame is 393 wide. Desktop Chrome at a phone size rather
// than an emulated phone, so the same browser renders every width.
const mobile = {
  ...devices['Desktop Chrome'],
  viewport: { width: 393, height: 852 },
}

export default defineConfig({
  testDir: '.',
  outputDir: './results',
  // One folder per suite and width; the screenshots stay on this machine.
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  fullyParallel: true,
  workers: '75%',
  retries: 0,
  reporter: [['list'], ['html', { outputFolder: './report', open: 'never' }]],
  timeout: 60_000,
  expect: {
    toHaveScreenshot: {
      // Allow anti-aliasing noise, nothing more: 0.1% of the pixels.
      maxDiffPixelRatio: 0.001,
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
    },
  },
  use: {
    browserName: 'chromium',
    // Same colours and fonts from run to run.
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'America/Toronto',
    // Sliders (Splide) start paused for visitors who prefer reduced motion,
    // so every run screenshots the first slide.
    reducedMotion: 'reduce',
  },
  projects: [
    {
      name: 'components-desktop',
      testMatch: 'components.spec.ts',
      use: desktop,
    },
    { name: 'components-mobile', testMatch: 'components.spec.ts', use: mobile },
  ],
})
