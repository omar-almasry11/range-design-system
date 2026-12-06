import type { StorybookConfig } from '@storybook/vue3-vite'

const config: StorybookConfig = {
  stories: ['../src/components/**/*.mdx', '../src/components/**/*.stories.@(js|ts)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/vue3-vite',
  // The logo and tab icon Storybook's own UI shows (theme.ts, manager-head.html)
  // and the Getting Started pages use; and the photographs the stories show
  // (src/components/stories/photos.ts).
  staticDirs: [
    { from: './assets', to: '/storybook-assets' },
    { from: '../src/components/stories/photos', to: '/ds-photos' },
  ],
}
export default config
