import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ApplyingColorPage from './ApplyingColorPage.vue'

/**
 * Foundations/Color/Applying color: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Color/Applying color',
  component: ApplyingColorPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ApplyingColorPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const ApplyingColor: Story = { name: 'Applying color' }
