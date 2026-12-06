import type { Meta, StoryObj } from '@storybook/vue3-vite'
import VideoEmbed from './VideoEmbed.vue'
import { PHOTOS } from './stories/photos'

const VIDEO = 'https://www.youtube.com/watch?v=v5QDdxJUo0g'
const POSTER = `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-cityscape.jpg`

const meta = {
  title: 'Media/VideoEmbed',
  component: VideoEmbed,
  tags: ['autodocs'],
  args: {
    url: VIDEO,
    title: 'A morning on the water',
    caption: 'Setting out across the bay at first light.',
    credits: 'Courtesy of the property',
    variant: 'framed',
    poster: '',
  },
  argTypes: {
    url: {
      control: 'text',
      description:
        'YouTube or Vimeo URL. Share links are converted to embed URLs; embed URLs pass through.',
    },
    title: {
      control: 'text',
      description:
        'Accessible name of the iframe, and of the play button on `facade`.',
    },
    caption: {
      control: 'text',
      description: 'Caption under the player (HTML).',
    },
    credits: {
      control: 'text',
      description: 'Credit under the caption (HTML).',
    },
    variant: {
      control: 'inline-radio',
      options: ['framed', 'responsive', 'facade'],
      description:
        '`framed`: 600px min-height with a hairline border. `responsive`: the story player (YouTube 600px, Vimeo on a height ladder). `facade`: poster and play button, iframe mounts on click.',
    },
    poster: {
      control: 'text',
      description:
        '`facade` only. Defaults to the YouTube thumbnail for YouTube URLs.',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1066px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof VideoEmbed>

export default meta
type Story = StoryObj<typeof meta>

/** Hotel supplementary video, offer video and two-up video slot. */
export const Framed: Story = {}

/** The story video block's player: no border, fixed 600px for YouTube. */
export const Responsive: Story = {
  args: { variant: 'responsive', caption: '', credits: '' },
}

/** Awards nominee video: poster and play button until clicked. */
export const Facade: Story = {
  args: { variant: 'facade', caption: '', credits: '' },
}

/** A facade with its own poster, for hosts without a thumbnail service. */
export const FacadeWithPoster: Story = {
  args: { variant: 'facade', poster: POSTER, caption: '', credits: '' },
}
