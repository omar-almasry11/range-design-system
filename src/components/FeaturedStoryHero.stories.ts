import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FeaturedStoryHero from './FeaturedStoryHero.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Hero & Opener/FeaturedStoryHero',
  component: FeaturedStoryHero,
  tags: ['autodocs'],
  args: {
    title: 'Three Days in the Andes',
    href: '/stories/three-days-in-the-andes',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'Rooftops at dusk below the mountains',
    category: 'Ecuador',
    description:
      'Colonial plazas, cloud forest lodges and a market town worth the early start.',
    authors: ['Range Editors'],
    variant: 'split',
    priority: true,
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['split', 'wide'],
      description:
        '`split`: the homepage centre story (a ~54% column, 728:485 image, centred copy). `wide`: the full-width inner hero (1360:765 image, copy split beneath).',
    },
    title: { control: 'text', description: 'Headline. Rendered as HTML.' },
    href: {
      control: 'text',
      description: 'Story URL. Without it the hero renders as a `<div>`.',
    },
    image: { control: 'text', description: 'Cloudinary or Contentful URL.' },
    imageAlt: { control: 'text' },
    category: {
      control: 'text',
      description: 'Pre-resolved eyebrow — destination, theme or advice name.',
    },
    description: {
      control: 'text',
      description:
        'Standfirst. Rendered as HTML; clamped to 2 (split) or 3 (wide) lines.',
    },
    authors: {
      control: 'object',
      description: 'Display names, rendered as "By A and B".',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3', 'h4'],
      description: 'Defaults to h2 for `split`, h3 for `wide`.',
    },
    priority: {
      control: 'boolean',
      description: 'Eager-load the image with high fetch priority.',
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof FeaturedStoryHero>

export default meta
type Story = StoryObj<typeof meta>

/** Homepage centre story. */
export const Split: Story = {}

/** Full-width inner hero, with two bylined authors. */
export const Wide: Story = {
  args: {
    variant: 'wide',
    title: 'Crossing the Estuary',
    href: '/stories/crossing-the-estuary',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boat crossing a wide river',
    category: 'Itinerary',
    authors: ['Range Editors', 'Guest Contributor'],
  },
}
