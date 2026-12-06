import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SearchEmptyState from './SearchEmptyState.vue'

const meta = {
  title: 'Feedback & Status/SearchEmptyState',
  component: SearchEmptyState,
  tags: ['autodocs'],
  args: {
    query: 'Atlantis',
    visible: true,
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1200px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof SearchEmptyState>

export default meta
type Story = StoryObj<typeof meta>

/** Shown under an on-page SearchBar when the search matches nothing. */
export const Default: Story = {}

/** Long queries wrap instead of overflowing on narrow screens. */
export const LongQuery: Story = {
  args: {
    query: 'Overwater bungalows with a private plunge pool and butler service',
  },
}
