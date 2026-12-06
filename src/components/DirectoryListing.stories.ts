import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DirectoryListing from './DirectoryListing.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`
const photos = ['cityscape', 'manonboat', 'fruit', 'ladystanding']
const hotels = [
  ['Casa Gangotena', 'Quito - Ecuador'],
  ['Mashpi Lodge', 'Pichincha - Ecuador'],
  ['Hacienda Zuleta', 'Imbabura - Ecuador'],
  ['Finch Bay', 'Galápagos - Ecuador'],
  ['Mansión Alcázar', 'Cuenca - Ecuador'],
  ['Hotel Boutique Los Jardines', 'Cuenca - Ecuador'],
  ['Pikaia Lodge', 'Galápagos - Ecuador'],
].map(([title, location], i) => ({
  title,
  location,
  href: '#',
  image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-${photos[i % photos.length]}.jpg`,
  rating: 5,
  details: [
    { label: 'Rooms', value: String(20 + i) },
    { label: 'Style', value: 'Boutique' },
  ],
}))
const options = (names: string[]) =>
  names.map((title) => ({ value: title.toLowerCase(), title, selected: false }))

const meta = {
  title: 'Features/Directories/DirectoryListing',
  component: DirectoryListing,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A directory page’s results (hotels, cruise lines, ships): the filter bar, which drives the URL, an optional name search (title and location, 300ms debounce), and the cards paged with Show More. Place it in a Section; the page heading is the Section’s.',
      },
    },
  },
  args: {
    cards: hotels,
    searchable: true,
    searchPlaceholder: 'Search hotels…',
    filters: [
      { key: 'countries', placeholder: 'Country', icon: 'country-flag' },
      { key: 'styles', placeholder: 'Hotel Style', icon: 'hotels-sm' },
    ],
    filterData: {
      countries: options(['Ecuador', 'Peru', 'Chile']),
      styles: options(['Boutique', 'Lodge', 'Resort']),
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:32px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof DirectoryListing>

export default meta
type Story = StoryObj<typeof meta>

/** Hotels: name search, filters and six cards, then Show More. */
export const Hotels: Story = {}

/** Cruise lines and ships have no name search. */
export const WithoutSearch: Story = { args: { searchable: false } }
