import type { Meta, StoryObj } from '@storybook/vue3-vite'
import StarRating from './StarRating.vue'

const meta = {
  title: 'Content/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  args: {
    rating: 5,
  },
  argTypes: {
    rating: {
      control: { type: 'range', min: 0, max: 5, step: 0.5 },
    },
  },
} satisfies Meta<typeof StarRating>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const HalfStar: Story = {
  args: { rating: 4.5 },
}
