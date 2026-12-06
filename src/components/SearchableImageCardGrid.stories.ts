import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SearchableImageCardGrid from './SearchableImageCardGrid.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`
const photos = ['cityscape', 'manonboat', 'fruit', 'ladystanding']
const names = [
  'Quito',
  'Côte d’Azur',
  'Galápagos',
  'Amalfi Coast',
  'Cuenca',
  'Bali',
]

const meta = {
  title: 'Features/TravelGuides/SearchableImageCardGrid',
  component: SearchableImageCardGrid,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The travel guides list: a search bar narrowing a grid of image cards by title, A–Z (accents folded), with an empty state when nothing matches. Place it in a Section; the page heading is the Section’s.',
      },
    },
  },
  args: {
    placeholder: 'Search travel guides…',
    items: names.map((title, i) => ({
      title,
      href: `/travel-guides/${i}`,
      image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-${photos[i % photos.length]}.jpg`,
      imageAlt: title,
    })),
  },
  decorators: [
    () => ({ template: '<div style="padding:32px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof SearchableImageCardGrid>

export default meta
type Story = StoryObj<typeof meta>

/** All guides, A–Z. Type in the search bar to narrow them. */
export const Default: Story = {}

/** Nothing to show yet. */
export const Empty: Story = { args: { items: [] } }
