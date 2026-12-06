import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsCarousel from './AwardsCarousel.vue'
import { featuredAwards } from './awards.fixtures'

const meta = {
  title: 'Features/Awards/AwardsCarousel',
  component: AwardsCarousel,
  tags: ['autodocs'],
  args: {
    slides: featuredAwards,
    priority: false,
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1200px; margin:0 auto; padding:0 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardsCarousel>

export default meta
type Story = StoryObj<typeof meta>

/** Arrows, counter and progress bars; swipe on touch screens. Slide 2 shows tags after the award text; slide 3 has no image or links. */
export const Default: Story = {}

/** One slide: the controls are hidden. */
export const SingleSlide: Story = {
  args: { slides: featuredAwards.slice(0, 1) },
}
