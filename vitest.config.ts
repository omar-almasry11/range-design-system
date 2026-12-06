import { defineConfig, mergeConfig } from 'vitest/config'
import { configDefaults } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      environment: 'happy-dom',
      // tests/visual holds the Playwright screenshot tests (npm run visual).
      exclude: [...configDefaults.exclude, 'tests/visual/**'],
    },
  }),
)
