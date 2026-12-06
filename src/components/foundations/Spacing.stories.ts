import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SpacingPage from './SpacingPage.vue'

/**
 * Foundations/Spacing: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Spacing',
  component: SpacingPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SpacingPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const Spacing: Story = { name: 'Spacing' }
