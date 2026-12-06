import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ComponentIndexPage from './ComponentIndexPage.vue'

/**
 * Getting Started/Component index: a page of documentation, not a component. Its rows are read
 * from the component files (see ./componentIndex.ts).
 */
const meta = {
  title: 'Getting Started/Component index',
  component: ComponentIndexPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ComponentIndexPage>

export default meta
type Story = StoryObj<typeof meta>

// Named after the page, so the sidebar shows one entry, not a folder.
export const ComponentIndex: Story = { name: 'Component index' }
