import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AdvisorListing from './AdvisorListing.vue'
import { PHOTOS } from './stories/photos'

const PORTRAITS = [
  `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-ladystanding.jpg`,
  `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-manonboat.jpg`,
  `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-cityscape.jpg`,
]
const advisors = [
  'Jacqueline Walsh',
  'Marco Bellini',
  'Amira Haddad',
  'Liam O’Connor',
  'Sofia Duarte',
  'Grace Chen',
  'Noah Tremblay',
  'Priya Nair',
].map((name, i) => ({
  id: String(i),
  name,
  href: '#',
  image: PORTRAITS[i % PORTRAITS.length],
  agency: 'Northwind Travel and Cruises',
  icons: ['cruise-illustration-sm', 'adventuresm', 'groupssm'],
  destinations: i % 2 ? ['Italy', 'France'] : ['Worldwide'],
}))
const options = (names: string[]) =>
  names.map((title) => ({ value: title, title, selected: false }))

const meta = {
  title: 'Features/Advisors/AdvisorListing',
  component: AdvisorListing,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The advisors directory: a name search, the filter bar (which drives the URL), the advisor cards paged with Show More and, for a hand-picked selection, a note linking back to every advisor. Place it in a Section; the page heading is the Section’s.',
      },
    },
  },
  args: {
    advisors,
    filters: [
      { key: 'destination', placeholder: 'Destinations', icon: 'Globe' },
      {
        key: 'specialization',
        placeholder: 'Specialization',
        icon: 'hotel-star-rating',
      },
      { key: 'location', placeholder: 'Advisor Location', icon: 'mapPin' },
    ],
    filterData: {
      destination: options(['Worldwide', 'Italy', 'France']),
      specialization: options(['Cruise', 'Adventure', 'Groups']),
      location: options(['Ontario, Canada', 'Florida, United States']),
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:32px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof AdvisorListing>

export default meta
type Story = StoryObj<typeof meta>

/** Eight advisors: six cards, then Show More. */
export const Default: Story = {}

/** Arrived from an Advisor Match Showcase: only its picks. */
export const Selection: Story = {
  args: { advisors: advisors.slice(0, 3), selection: true },
}
