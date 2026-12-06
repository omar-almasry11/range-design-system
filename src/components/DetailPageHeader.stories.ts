import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DetailPageHeader from './DetailPageHeader.vue'

const meta = {
  title: 'Hero & Opener/DetailPageHeader',
  component: DetailPageHeader,
  tags: ['autodocs'],
  args: {
    title: 'Dreams Cozumel Cape Resort & Spa',
    location: 'Cozumel, Quintana Roo—Mexico',
    rating: 5,
  },
  decorators: [
    () => ({ template: '<div style="padding: 64px 24px"><story /></div>' }),
  ],
} satisfies Meta<typeof DetailPageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
