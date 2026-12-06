import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LayoutPage from './LayoutPage.vue'

/**
 * Foundations/Layout: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Layout',
  component: LayoutPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LayoutPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const Layout: Story = { name: 'Layout' }
