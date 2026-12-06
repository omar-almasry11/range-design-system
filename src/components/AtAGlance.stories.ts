import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AtAGlance from './AtAGlance.vue'

const items = [
  { icon: 'airports-illustration', label: 'Airport', value: '25 miles' },
  { icon: 'hotel-rooms-illustration', label: 'Rooms', value: '154' },
  { icon: 'hotels', label: 'Style', value: 'Resort' },
  { icon: 'adventure-illustration', label: 'Setting', value: 'Beachfront' },
]

const meta = {
  title: 'Features/Hotels/AtAGlance',
  component: AtAGlance,
  tags: ['autodocs'],
  args: {
    items,
    title: 'At a glance',
    showTitle: false,
  },
  decorators: [
    () => ({ template: '<div style="padding: 48px 24px"><story /></div>' }),
  ],
} satisfies Meta<typeof AtAGlance>

export default meta
type Story = StoryObj<typeof meta>

export const Compact: Story = {}

export const WithTitle: Story = {
  args: { showTitle: true },
}
