import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ColorPalettePage from './ColorPalettePage.vue'

/**
 * Foundations/Color/Palette: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Color/Palette',
  component: ColorPalettePage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ColorPalettePage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const Palette: Story = { name: 'Palette' }
