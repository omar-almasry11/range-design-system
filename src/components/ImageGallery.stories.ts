import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ImageGallery from './ImageGallery.vue'
import { PHOTOS } from './stories/photos'

const BASE = `${PHOTOS}/ecuador_images`

const images = [
  {
    url: `${BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    alt: 'Quito rooftops at dusk',
    caption:
      'The colonial centre of Quito, the first city ever inscribed on the UNESCO World Heritage list.',
    credits: 'Yolanda Escobar Jimenez',
  },
  {
    url: `${BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    alt: 'A boatman on the water',
    caption:
      'Crossing the estuary at first light, an hour before the market opens.',
    credits: 'Yolanda Escobar Jimenez',
  },
  {
    url: `${BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    alt: 'Market fruit stall',
    caption:
      'Tree tomatoes, naranjilla and granadilla piled high on a market stall.',
    credits: 'Yolanda Escobar Jimenez',
  },
  {
    url: `${BASE}/ecuador-yolandadscobarjimenez-ladystanding.jpg`,
    alt: 'A woman in traditional dress',
    caption: 'A weaver outside her workshop in the highlands.',
    credits: 'Yolanda Escobar Jimenez',
  },
]

const meta = {
  title: 'Media/ImageGallery',
  component: ImageGallery,
  tags: ['autodocs'],
  args: {
    images,
    label: 'Hotel photo gallery',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1280px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof ImageGallery>

export default meta
type Story = StoryObj<typeof meta>

/** The editorial default: 1400ms cross-dissolve, trailing caption, serif index. */
export const Default: Story = {}

/** A single image: no controls, no index, no live region chatter. */
export const SingleImage: Story = {
  args: { images: [images[0]] },
}

/** Captions are optional — the meta row collapses to just the index. */
export const WithoutCaptions: Story = {
  args: {
    images: images.map(({ url, alt }) => ({ url, alt })),
  },
}

/**
 * Autoplay. Pauses on hover/focus and while off screen, and stops for good
 * once you use an arrow, a swipe, or the arrow keys.
 */
export const Autoplay: Story = {
  args: {
    autoplay: true,
    autoplayDelay: 2000,
    autoplayInterval: 7000,
  },
}
