import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LogosPage from './LogosPage.vue'

/**
 * Foundations/Logos: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Logos',
  component: LogosPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LogosPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const Logos: Story = { name: 'Logos' }
