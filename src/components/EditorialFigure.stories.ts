import type { Meta, StoryObj } from '@storybook/vue3-vite'
import EditorialFigure from './EditorialFigure.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Media/EditorialFigure',
  component: EditorialFigure,
  tags: ['autodocs'],
  args: {
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    alt: 'Rooftops at dusk',
    caption: 'The old town at dusk.',
    credits: 'Courtesy of the guide',
    variant: 'wide',
    priority: false,
  },
  argTypes: {
    image: { control: 'text', description: 'Image URL.' },
    alt: { control: 'text', description: 'Alt text.' },
    caption: { control: 'text', description: 'Optional caption.' },
    credits: { control: 'text', description: 'Optional credit.' },
    variant: {
      control: 'inline-radio',
      options: ['wide', 'narrow', 'square', 'inset'],
      description:
        'Measure from 1024px. `wide`: 75% capped at 1300px. `narrow`: 664px, centred. `square`: 664px, cropped 1:1. `inset`: full row with 107px gutters.',
    },
    priority: {
      control: 'boolean',
      description: 'Above-the-fold only: loads the image eagerly.',
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof EditorialFigure>

export default meta
type Story = StoryObj<typeof meta>

/** Story and listicle full-width image. */
export const Wide: Story = {}

/** Story text-aligned image. */
export const Narrow: Story = {
  args: {
    variant: 'narrow',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    alt: 'A boat crossing the estuary',
  },
}

/** Story full-width square image. */
export const Square: Story = {
  args: {
    variant: 'square',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    alt: 'Fruit stacked at a market stall',
  },
}

/** Offer detail image, lined up with the offer video. */
export const Inset: Story = {
  args: { variant: 'inset' },
}
