import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TestimonialsCarousel from './TestimonialsCarousel.vue'

const items = [
  {
    eyebrow: 'Toronto, Canada',
    title: 'The trip of a lifetime',
    content:
      'Every detail was taken care of, from the airport transfers to the dinner reservations. We could simply enjoy ourselves.',
    author: 'Sarah M.',
  },
  {
    eyebrow: 'Miami, United States',
    title: 'Knows the Mediterranean inside out',
    content:
      'Our cruise was perfectly matched to what we wanted, and the shore excursions were the highlight of the summer.',
    author: 'David R.',
  },
]

const meta = {
  title: 'Features/Advisors/TestimonialsCarousel',
  component: TestimonialsCarousel,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Client testimonials between two rules, one at a time with arrows when there is more than one (Preline carousel). The carousel takes the height of the slide on show.',
      },
    },
  },
  args: { items },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1128px;padding:32px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof TestimonialsCarousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** One testimonial: no arrows, singular label. */
export const Single: Story = { args: { items: items.slice(0, 1) } }
