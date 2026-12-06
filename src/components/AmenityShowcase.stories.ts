import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AmenityShowcase from './AmenityShowcase.vue'
import type { AmenityShowcaseItem } from './AmenityShowcase.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const items: AmenityShowcaseItem[] = [
  {
    title: 'Private Boat Transfers',
    body: '<p>Arrive by water: a private launch meets you at the harbour and brings you straight to the hotel’s jetty.</p>',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boat crossing a calm estuary',
  },
  {
    title: 'Market Breakfast',
    body: '<p>Breakfast is built around the morning market, with tropical fruit and fresh juices served on your terrace.</p>',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Tropical fruit at a market stall',
  },
]

const meta = {
  title: 'Features/Offers/AmenityShowcase',
  component: AmenityShowcase,
  tags: ['autodocs'],
  args: {
    items: [items[0]],
    variant: 'split',
    title: 'Amenity',
    headingLevel: 'h2',
    itemHeadingLevel: 'h3',
  },
  argTypes: {
    items: {
      control: false,
      description:
        '`{ title, body?, image?, imageAlt? }`. `body` is rendered as HTML.',
    },
    variant: {
      control: 'inline-radio',
      options: ['split', 'stacked'],
      description:
        'split — image beside copy from 1024px, one row per item. stacked — image over copy, two items a row from 1024px.',
    },
    title: { control: 'text', description: 'Optional section heading.' },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Level of the section heading.',
    },
    itemHeadingLevel: {
      control: 'inline-radio',
      options: ['h3', 'h4'],
      description: 'Level of each item title.',
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof AmenityShowcase>

export default meta
type Story = StoryObj<typeof meta>

/** Single amenity: image and copy side by side. */
export const Split: Story = {}

/** Two amenities, each image over its copy. */
export const Stacked: Story = {
  args: { items, variant: 'stacked', title: '' },
}
