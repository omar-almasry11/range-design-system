import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
import { createPinia } from 'pinia'
import 'preline/preline'
import './preview.css'
import { rangeTheme } from './theme'

// The library's own stylesheet: Tailwind, the tokens and the base rules.
import '../src/css/design-system.css'

setup((app) => {
  app.use(createPinia())
})

const preview: Preview = {
  parameters: {
    // Docs pages (autodocs and MDX) wear the same Range theme as the sidebar.
    docs: { theme: rangeTheme },
    // The sidebar's categories, in this order (docs/design-system.md,
    // "Storybook catalogue"). A story's title is `<Category>/<ComponentName>`;
    // foundations/__tests__/catalogue.test.ts fails on a title outside these
    // categories and reads this list, so keep it a plain literal. Pages sort
    // A–Z within a category; stories keep their file order.
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Getting Started',
          [
            'Introduction',
            'Design tokens',
            'Using tokens in code',
            'Component index',
          ],
          'Foundations',
          [
            'Color',
            ['Palette', 'Applying color'],
            'Typography',
            ['Typefaces', 'Type styles'],
            'Spacing',
            'Layout',
            'Shape & elevation',
            'Motion',
            'Logos',
          ],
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
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
}

export default preview
