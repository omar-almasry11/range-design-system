import type { Meta, StoryObj } from '@storybook/vue3-vite'
import type { DirectoryCardItem } from './DirectoryCard.vue'
import DirectoryCardPanel from './DirectoryCardPanel.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const ships: DirectoryCardItem[] = [
  {
    title: 'Northern Light',
    href: '/ship/northern-light',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'City skyline',
    details: [
      { label: 'Launched', value: '2023' },
      { label: 'Guests', value: '930' },
      { label: 'Type', value: 'Ocean' },
      { label: 'Style', value: 'Luxury' },
    ],
  },
  {
    title: 'Southern Cross',
    href: '/ship/southern-cross',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A man on a boat',
    details: [
      { label: 'Launched', value: '2019' },
      { label: 'Guests', value: '1,200' },
      { label: 'Type', value: 'River' },
      { label: 'Style', value: 'Premium' },
    ],
  },
]

const meta: Meta<typeof DirectoryCardPanel> = {
  title: 'Container/DirectoryCardPanel',
  component: DirectoryCardPanel,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Ship Profiles',
    subtitle:
      'Ships inspiration from the pages of the award-winning Range magazine.',
    ctaText: 'View all ship profiles',
    ctaHref: '/ships',
    items: ships,
  },
}

export default meta
type Story = StoryObj<typeof DirectoryCardPanel>

/** A cruise line's ships. */
export const Ships: Story = {}

/** A ship's cruise line: one card, at its directory width. */
export const SingleCruiseLine: Story = {
  args: {
    title: 'Cruise line',
    subtitle:
      'Cruise line inspiration from the pages of the award-winning Range magazine.',
    ctaText: 'View all cruise lines',
    ctaHref: '/cruise-lines',
    items: [
      {
        title: 'Northern Star Cruises',
        href: '/cruise-line/northern-star-cruises',
        image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
        imageAlt: 'Fruit at a market stall',
        details: [
          { label: 'Fleet', value: '12' },
          { label: 'Newest Ship', value: 'Northern Light' },
          { label: 'Type', value: 'Ocean' },
        ],
      },
    ],
  },
}
