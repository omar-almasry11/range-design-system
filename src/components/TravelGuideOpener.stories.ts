import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TravelGuideOpener from './TravelGuideOpener.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Hero & Opener/TravelGuideOpener',
  component: TravelGuideOpener,
  tags: ['autodocs'],
  args: {
    title: 'Ecuador',
    eyebrow: 'Travel Guide',
    partnerName: '',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'Rooftops at dusk below the mountains',
    description:
      '<p>From the Andes to the Amazon and out to the Galápagos, a small country that packs in four worlds.</p>',
  },
  argTypes: {
    title: { control: 'text', description: 'The page h1. Rendered as HTML.' },
    eyebrow: {
      control: 'text',
      description: 'Small uppercase line above the title. Rendered as HTML.',
    },
    partnerName: {
      control: 'text',
      description:
        'For partner-integrated guides: adds a "RANGE x {partnerName}" lockup.',
    },
    image: { control: 'text', description: 'Cloudinary or Contentful URL.' },
    imageAlt: { control: 'text' },
    description: {
      control: 'text',
      description: 'Excerpt under the image, as pre-rendered HTML.',
    },
  },
} satisfies Meta<typeof TravelGuideOpener>

export default meta
type Story = StoryObj<typeof meta>

/** Standard destination guide opener. */
export const Default: Story = {}

/** Partner-integrated guide, with the RANGE x partner lockup. */
export const PartnerIntegrated: Story = {
  args: { partnerName: 'Partner Name' },
}
