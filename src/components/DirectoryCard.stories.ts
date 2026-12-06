import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DirectoryCard from './DirectoryCard.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Content/DirectoryCard',
  component: DirectoryCard,
  tags: ['autodocs'],
  args: {
    title: 'Northern Star Cruises',
    href: '/cruise-line/northern-star-cruises',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boat on calm water',
    details: [
      { label: 'Fleet', value: '12' },
      { label: 'Newest Ship', value: 'Northern Light' },
      { label: 'Type', value: 'Ocean' },
    ],
    headingLevel: 'h2',
  },
  argTypes: {
    title: { control: 'text', description: 'Card heading (HTML).' },
    href: { control: 'text', description: 'Detail page URL.' },
    image: { control: 'text', description: 'Cloudinary image URL.' },
    imageAlt: { control: 'text', description: 'Image alt text.' },
    eyebrow: {
      control: 'text',
      description: 'Caption above the title, e.g. a ship’s cruise line (HTML).',
    },
    rating: {
      control: { type: 'range', min: 0, max: 5, step: 0.5 },
      description: 'Hotel stars above the title. 0 hides them.',
    },
    location: {
      control: 'text',
      description: 'Caption under the title, e.g. "City - Country".',
    },
    details: {
      control: 'object',
      description:
        'Key facts `{ label, value }[]`, divided by thin rules. Empty values are dropped.',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Heading tag for the title.',
    },
    imageSizes: {
      control: 'text',
      description:
        'Override the `<img sizes>` for slots other than the 2-up grid.',
    },
  },
  decorators: [
    () => ({
      template: '<div style="width:640px; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof DirectoryCard>

export default meta
type Story = StoryObj<typeof meta>

/** Cruise line directory: title and fleet facts. */
export const CruiseLine: Story = {}

/** Hotel directory: stars, title, location and four facts. */
export const Hotel: Story = {
  args: {
    title: 'Seaside Retreat',
    href: '/hotel/seaside-retreat',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'City rooftops at dusk',
    rating: 4.5,
    location: 'Quito - Ecuador',
    details: [
      { label: 'Airport', value: '12 miles' },
      { label: 'Rooms', value: '86' },
      { label: 'Style', value: 'Boutique' },
      { label: 'Setting', value: 'City' },
    ],
  },
}

/** Ship directory: cruise line eyebrow over the ship name. */
export const Ship: Story = {
  args: {
    title: 'Northern Light',
    href: '/ship/northern-light',
    eyebrow: 'Northern Star Cruises',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Fruit at a market stall',
    details: [
      { label: 'Launched', value: '2023' },
      { label: 'Guests', value: '930' },
      { label: 'Type', value: 'Ocean' },
      { label: 'Style', value: 'Luxury' },
    ],
  },
}
