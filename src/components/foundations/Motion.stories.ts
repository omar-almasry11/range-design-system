import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MotionPage from './MotionPage.vue'

/**
 * Foundations/Motion: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Motion',
  component: MotionPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MotionPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const Motion: Story = { name: 'Motion' }
