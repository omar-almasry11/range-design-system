import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MediaPair from './MediaPair.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`
const VIDEO = 'https://www.youtube.com/embed/v5QDdxJUo0g'

const meta = {
  title: 'Media/MediaPair',
  component: MediaPair,
  tags: ['autodocs'],
  args: {
    title: '',
    items: [
      {
        url: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
        alt: 'A boat crossing the estuary',
        caption: 'Crossing the estuary at low tide.',
        credits: 'Courtesy of the guide',
      },
      {
        url: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
        alt: 'Fruit stacked at a market stall',
        caption: 'The morning market.',
        credits: 'Courtesy of the guide',
      },
    ],
  },
  argTypes: {
    items: {
      control: 'object',
      description:
        'Two `{ type?, url, alt?, caption?, credits? }` items. `type: "video"` renders the framed player. Items without a url are dropped.',
    },
    title: {
      control: 'text',
      description: 'Optional heading above the pair (HTML).',
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof MediaPair>

export default meta
type Story = StoryObj<typeof meta>

/** Two images side by side from 1024px, stacked below. */
export const TwoImages: Story = {}

/** Video on the left, image on the right. */
export const VideoAndImage: Story = {
  args: {
    title: 'On the river',
    items: [
      {
        type: 'video',
        url: VIDEO,
        caption: 'Downstream by canoe.',
        credits: 'Courtesy of the guide',
      },
      {
        url: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
        alt: 'Rooftops at dusk',
        caption: 'Back in town by dusk.',
      },
    ],
  },
}
