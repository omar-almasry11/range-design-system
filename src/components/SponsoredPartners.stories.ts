import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SponsoredPartners from './SponsoredPartners.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`
const slide = (title: string, photo: string) => ({
  title,
  href: '#',
  image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-${photo}.jpg`,
  imageAlt: title,
  descriptionHtml:
    '<p>A short note from the partner about what makes it worth the trip.</p>',
})

const meta = {
  title: 'Features/TravelGuides/SponsoredPartners',
  component: SponsoredPartners,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A travel guide\'s sponsored block (`travel-guides-guide-featured-hotels-experiences-cruises`): an accent panel with a centred "Sponsored" heading over one FeaturedPartnerSlider per partner type, images alternating sides. Types with no slides are left out.',
      },
    },
  },
  args: {
    title: 'Where to Stay and What to Do',
    groups: [
      {
        label: 'Hotel',
        slides: [
          slide('A colonial house in the old town', 'cityscape'),
          slide('A lodge above the market', 'fruit'),
        ],
      },
      {
        label: 'Experience',
        slides: [slide('Dawn on the estuary', 'manonboat')],
      },
      { label: 'Cruise', slides: [] },
    ],
  },
} satisfies Meta<typeof SponsoredPartners>

export default meta
type Story = StoryObj<typeof meta>

/** Hotels and experiences; the empty cruise group is left out. */
export const Default: Story = {}
