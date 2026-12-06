import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ImageCard from './ImageCard.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Content/ImageCard',
  component: ImageCard,
  tags: ['autodocs'],
  args: {
    title: 'Ecuador',
    href: '/travel-guides/ecuador',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'Quito rooftops at dusk',
    variant: 'portrait',
    headingLevel: 'h3',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['portrait', 'landscape', 'featured'],
    },
    eyebrow: { control: 'text' },
    headingLevel: { control: 'inline-radio', options: ['h2', 'h3', 'h4'] },
  },
  // The card takes its width from its parent; each story sets a slot width.
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof ImageCard>

export default meta
type Story = StoryObj<typeof meta>

/** A travel guide card, as on the homepage and /travel-guides. */
export const Portrait: Story = {
  decorators: [
    () => ({ template: '<div style="width:360px"><story /></div>' }),
  ],
}

/** With an eyebrow, as in the Featured Travel Guide section. */
export const PortraitWithEyebrow: Story = {
  name: 'Portrait with eyebrow',
  args: { eyebrow: 'Travel Guide', title: 'Ecuador' },
  decorators: [
    () => ({ template: '<div style="width:360px"><story /></div>' }),
  ],
}

/** Advice, story themes and magazine back issues. */
export const Landscape: Story = {
  args: {
    title: 'Crossing the estuary',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    variant: 'landscape',
  },
  decorators: [
    () => ({ template: '<div style="width:600px"><story /></div>' }),
  ],
}

/** The single hero on /magazines: wide ratio and a deeper hover dim. */
export const Featured: Story = {
  args: {
    title: 'Range',
    href: '/magazines/range',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    variant: 'featured',
    headingLevel: 'h2',
  },
  decorators: [
    () => ({ template: '<div style="width:1100px"><story /></div>' }),
  ],
}
