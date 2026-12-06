import type { Meta, StoryObj } from '@storybook/vue3-vite'
import RuledPromoLink from './RuledPromoLink.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Navigation/RuledPromoLink',
  component: RuledPromoLink,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Headline' },
    href: { control: 'text', description: 'Destination of the whole row' },
    image: {
      control: 'text',
      description: 'Thumbnail URL (164×164, cover top)',
    },
    imageAlt: { control: 'text', description: 'Thumbnail alt text' },
    eyebrow: {
      control: 'text',
      description: 'Small uppercase label above the title',
    },
    ctaText: {
      control: 'text',
      description:
        'Ends the row in this text beside a smaller arrow, e.g. "View ship"',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Heading element',
    },
  },
  args: {
    title: 'Sign up for travel inspiration, delivered to your inbox',
    href: '/newsletter',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'Rooftops at dusk',
    headingLevel: 'h3',
  },
} satisfies Meta<typeof RuledPromoLink>

export default meta
type Story = StoryObj<typeof meta>

/** Newsletter invite between two rules, as at the end of a story. */
export const Default: Story = {}

/** The same row promoting a featured story. */
export const FeaturedStory: Story = {
  args: {
    title: 'Find out the best time to visit the Galápagos',
    href: '/stories/galapagos',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boat crossing the estuary',
  },
}

/** Text and arrow only. */
export const WithoutImage: Story = {
  args: { image: '' },
}

/** "View …" text beside a smaller arrow, with an eyebrow, as on cruise line pages. */
export const WithViewText: Story = {
  args: {
    eyebrow: 'Princess Cruises',
    title: 'Star Princess',
    href: '/ship/star-princess',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A ship at sea',
    ctaText: 'View ship',
  },
}
