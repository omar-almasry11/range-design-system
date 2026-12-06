import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ShapeElevationPage from './ShapeElevationPage.vue'

/**
 * Foundations/Shape & elevation: a page of documentation, not a component. Its values are read from
 * src/css/tokens.css (see ./tokens.ts).
 */
const meta = {
  title: 'Foundations/Shape & elevation',
  component: ShapeElevationPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ShapeElevationPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const ShapeElevation: Story = { name: 'Shape & elevation' }
