import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TypeStylesPage from './TypeStylesPage.vue'

/**
 * Foundations/Typography/Type styles: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Typography/Type styles',
  component: TypeStylesPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TypeStylesPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const TypeStyles: Story = { name: 'Type styles' }
