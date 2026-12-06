import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DirectoryCardGrid from './DirectoryCardGrid.vue'
import type { DirectoryCardItem } from './DirectoryCard.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const photos = [
  'ecuador-yolandadscobarjimenez-cityscape.jpg',
  'ecuador-yolandadscobarjimenez-manonboat.jpg',
  'ecuador-yolandadscobarjimenez-fruit.jpg',
  'ecuador-yolandadscobarjimenez-ladystanding.jpg',
]

const hotelNames = [
  'Seaside Retreat',
  'The Garden House',
  'Harbour View Lodge',
  'Cloud Forest Inn',
  'The Old Quarter Hotel',
  'Lagoon Villas',
  'Mountain Hacienda',
  'Riverside Residences',
]

const hotels: DirectoryCardItem[] = hotelNames.map((title, i) => ({
  title,
  href: `/hotel/${title.toLowerCase().replace(/\s+/g, '-')}`,
  image: `${IMAGE_BASE}/${photos[i % photos.length]}`,
  imageAlt: title,
  rating: i % 3 === 0 ? 4.5 : 5,
  // A missing location keeps the facts row aligned with its neighbour.
  location: i === 1 ? '' : 'Quito - Ecuador',
  details: [
    { label: 'Airport', value: `${10 + i} miles` },
    { label: 'Rooms', value: String(40 + i * 7) },
    { label: 'Style', value: 'Boutique' },
    { label: 'Setting', value: i % 2 ? 'Beach' : 'City' },
  ],
}))

const cruiseLines: DirectoryCardItem[] = [
  'Northern Star Cruises',
  'Blue Horizon Voyages',
  'River & Sea Line',
  'Polar Expeditions',
].map((title, i) => ({
  title,
  href: `/cruise-line/${title.toLowerCase().replace(/\W+/g, '-')}`,
  image: `${IMAGE_BASE}/${photos[(i + 1) % photos.length]}`,
  imageAlt: title,
  details: [
    { label: 'Fleet', value: String(4 + i * 3) },
    { label: 'Newest Ship', value: 'Northern Light' },
    { label: 'Type', value: i % 2 ? 'River' : 'Ocean' },
  ],
}))

const meta = {
  title: 'Layout/DirectoryCardGrid',
  component: DirectoryCardGrid,
  tags: ['autodocs'],
  args: {
    items: hotels,
    initialCount: 6,
    increment: 6,
    loadMoreLabel: 'Show More',
    headingLevel: 'h2',
  },
  argTypes: {
    items: {
      control: 'object',
      description:
        'The full result set (`DirectoryCardItem[]`); the grid pages through it client-side.',
    },
    initialCount: {
      control: 'number',
      description: 'Cards shown before the first "Show More".',
    },
    increment: {
      control: 'number',
      description: 'Cards added per "Show More" click (emits `showMore`).',
    },
    loadMoreLabel: { control: 'text', description: 'Load-more button label.' },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Heading tag for each card title.',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1360px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof DirectoryCardGrid>

export default meta
type Story = StoryObj<typeof meta>

/** Hotel directory: eight results, six shown, "Show More" reveals the rest. */
export const Hotels: Story = {}

/** Cruise line directory: everything fits, so no button. */
export const CruiseLines: Story = {
  args: { items: cruiseLines },
}

/** No results: the `empty` slot renders instead of the grid. */
export const Empty: Story = {
  render: (args) => ({
    components: { DirectoryCardGrid },
    setup: () => ({ args }),
    template: `
      <DirectoryCardGrid v-bind="args">
        <template #empty><p class="type-body-3">No hotels match these filters.</p></template>
      </DirectoryCardGrid>`,
  }),
  args: { items: [] },
}
