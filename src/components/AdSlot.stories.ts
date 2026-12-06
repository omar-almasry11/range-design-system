import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AdSlot from './AdSlot.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Content/AdSlot',
  component: AdSlot,
  tags: ['autodocs'],
  args: {
    kind: 'image',
    variant: 'banner',
    href: '/travel-guides/ecuador',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    mobileImage: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Discover Ecuador',
    label: 'Advertisement',
  },
  argTypes: {
    kind: {
      control: 'inline-radio',
      options: ['image', 'vimeo', 'youtube', 'video'],
      description: "The creative's media type",
    },
    variant: {
      control: 'inline-radio',
      options: ['banner', 'feature'],
      description:
        '`banner` leaderboard / 1365:417 video band, `feature` grey 1360:725 video stage',
    },
    href: { control: 'text', description: 'Click-through for image creatives' },
    image: { control: 'text', description: 'Desktop creative (970×250)' },
    mobileImage: {
      control: 'text',
      description: '≤540px creative (300×250); falls back to `image`',
    },
    imageAlt: { control: 'text', description: 'Alt text for the creative' },
    videoUrl: {
      control: 'text',
      description: 'Player embed URL (vimeo/youtube) or MP4 source (video)',
    },
    description: {
      control: 'text',
      description: 'Caption under a video creative (rendered as HTML)',
    },
    label: { control: 'text', description: 'Eyebrow above a video creative' },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof AdSlot>

export default meta
type Story = StoryObj<typeof meta>

/** A linked leaderboard; resize below 540px for the 300×250 creative. */
export const ImageBanner: Story = {}

/** A YouTube creative in the default band. */
export const VideoBanner: Story = {
  args: {
    kind: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/v5QDdxJUo0g',
    description: 'Sponsored by a travel partner.',
  },
}

/** A video creative promoted to the grey feature stage. */
export const VideoFeature: Story = {
  args: {
    kind: 'youtube',
    variant: 'feature',
    videoUrl: 'https://www.youtube.com/embed/v5QDdxJUo0g',
  },
}
