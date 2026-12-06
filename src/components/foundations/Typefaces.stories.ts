import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TypefacesPage from './TypefacesPage.vue'

/**
 * Foundations/Typography/Typefaces: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Typography/Typefaces',
  component: TypefacesPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TypefacesPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const Typefaces: Story = { name: 'Typefaces' }
