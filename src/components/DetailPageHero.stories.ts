import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DetailPageHero from './DetailPageHero.vue'
import { PHOTOS } from './stories/photos'

const BASE = PHOTOS

const meta = {
  title: 'Hero & Opener/DetailPageHero',
  component: DetailPageHero,
  tags: ['autodocs'],
  args: {
    title: 'Dreams Cozumel Cape Resort & Spa',
    location: 'Cozumel, Quintana Roo—Mexico',
    rating: 5,
    facts: [
      {
        icon: 'airports-illustration',
        label: 'Airport',
        value: 'CZM - 4 miles',
      },
      { icon: 'hotel-rooms-illustration', label: 'Rooms', value: 320 },
      { icon: 'hotels', label: 'Style', value: 'All-Inclusive' },
      { icon: 'adventure-illustration', label: 'Setting', value: 'Beach' },
    ],
    images: [
      {
        url: `${BASE}/curacao_guide_images/best_beaches_in_curacao_cas_abao.jpg`,
        alt: 'White-sand beach and turquoise water',
      },
      {
        url: `${BASE}/curacao_guide_images/best_beaches_in_curacao_playa_porto_mari.jpg`,
        alt: 'A quiet beach curving along turquoise water',
      },
    ],
    description:
      '<p>A beachfront resort on Cozumel’s quiet southern coast, with swimmable sand, seven restaurants and a full-service spa.</p>',
  },
} satisfies Meta<typeof DetailPageHero>

export default meta
type Story = StoryObj<typeof meta>

export const Hotel: Story = {}

/** Ships: the cruise line, linked, above the title; six facts. */
export const Ship: Story = {
  args: {
    title: 'Nieuw Statendam',
    location: 'Holland America Line',
    locationHref: '/cruise-line/holland-america-line',
    rating: 0,
    facts: [
      { icon: 'new-illustration', label: 'Launched', value: '2018' },
      {
        icon: 'route-illustration',
        label: 'Voyages',
        value: 'Northern Europe',
      },
      { icon: 'lugagge-illustration', label: 'Guests', value: '2,666' },
      {
        icon: 'ratio-illustration',
        label: 'Crew-To-Guest Ratio',
        value: '3:1',
      },
      { icon: 'anchor-illustration', label: 'Cruise Type', value: 'Ocean' },
      { icon: 'captain-illustration', label: 'Cruise Style', value: 'Premium' },
    ],
  },
}

/** Cruise lines: no location or rating, five facts. */
export const CruiseLine: Story = {
  args: {
    title: 'Aqua Expeditions',
    location: '',
    rating: 0,
    facts: [
      { icon: 'rudder-illustration', label: 'Fleet', value: '6 ships' },
      {
        icon: 'smallest-ship-illustration',
        label: 'Smallest Ship',
        value: 'Aqua Mare — 16 guests',
      },
      {
        icon: 'largest-ship-illustration',
        label: 'Largest Ship',
        value: 'Aqua Nera and Aqua Mekong — 40 guests',
      },
      {
        icon: 'newest-ship-illustration',
        label: 'Newest Ship',
        value: 'Aqua Lares — 30 guests',
      },
      {
        icon: 'anchor-illustration',
        label: 'Cruise Type',
        value: 'Expedition',
      },
    ],
    images: [
      {
        url: `${BASE}/cruise_lines/aqua_expeditions_aqua_lares.jpg`,
        alt: 'Aqua Expeditions',
      },
    ],
    description:
      '<p>Aqua Expeditions is a pioneer of small-ship luxury expedition cruising, from the Amazon to the Galápagos.</p>',
  },
}
