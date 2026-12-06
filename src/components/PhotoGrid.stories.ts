import type { Meta, StoryObj } from '@storybook/vue3-vite'
import PhotoGrid from './PhotoGrid.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`
const photos = [
  'cityscape',
  'manonboat',
  'fruit',
  'ladystanding',
  'cityscape',
  'fruit',
].map((photo, i) => ({
  id: String(i),
  url: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-${photo}.jpg`,
  alt: '',
}))

const meta = {
  title: 'Media/PhotoGrid',
  component: PhotoGrid,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A row of square photos (the Instagram feed, `instagram-photos-feed-section`): two to a row on mobile, six across from 1024px. The page fetches the photos; this only shows them, or a loading / error line.',
      },
    },
  },
  args: { photos },
  decorators: [
    () => ({ template: '<div style="padding:32px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof PhotoGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Loading: Story = { args: { photos: [], loading: true } }
