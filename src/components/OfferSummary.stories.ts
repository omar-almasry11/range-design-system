import type { Meta, StoryObj } from '@storybook/vue3-vite'
import OfferSummary from './OfferSummary.vue'
import { PHOTOS } from './stories/photos'

const meta = {
  title: 'Features/Offers/OfferSummary',
  component: OfferSummary,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "The top of an offer's details (`offers-offer-detail-cruise-facts`, `offers-offer-details-hotel-facts`): the partner's image or logo with the intro, the facts, the price lines and the quote form, in one centred column. The stories show the form frame without loading HubSpot.",
      },
    },
  },
  args: {
    image: `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    introHtml:
      '<p>Seven nights between Venice and Dubrovnik, with time ashore in every port.</p>',
    facts: [
      {
        icon: 'route-illustration',
        label: 'Route',
        value: 'Venice to Dubrovnik',
      },
      {
        icon: 'departure-illustration',
        label: 'Departure',
        value: 'May 4, 2027',
      },
      { icon: 'duration-illustration', label: 'Duration', value: '7 nights' },
      {
        icon: 'cruise-illustration',
        label: 'Ship',
        value: 'Star Breeze',
        href: '#',
        italic: true,
      },
    ],
    prices: ['US$4,299', 'CA$5,899'],
    priceNote: 'Per person, taxes and fees included',
    category: 'Owner’s Suite',
    form: { title: 'Get your Quote' },
  },
  decorators: [
    () => ({ template: '<div style="padding:32px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof OfferSummary>

export default meta
type Story = StoryObj<typeof meta>

/** A cruise offer. */
export const Cruise: Story = {}

/** A hotel offer: the hotel's logo at its own size. */
export const Hotel: Story = {
  args: {
    imageKind: 'logo',
    facts: [
      { icon: 'hotels-illustration', label: 'Style', value: 'Boutique' },
      { icon: 'airports-illustration', label: 'Airport', value: '12 miles' },
      { icon: 'map-illustration', label: 'Setting', value: 'City' },
      { icon: 'room-illustration', label: 'Rooms', value: '96' },
    ],
    category: '',
  },
}
