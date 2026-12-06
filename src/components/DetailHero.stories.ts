import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DetailHero from './DetailHero.vue'
import ImageGallery from './ImageGallery.vue'
import { PHOTOS } from './stories/photos'

const BASE = `${PHOTOS}/ecuador_images`

const description = `<p>A small expedition ship built for remote coastlines, with a handful of suites, a heated observation deck and naturalist guides on every landing.</p>`

const meta = {
  title: 'Hero & Opener/DetailHero',
  component: DetailHero,
  tags: ['autodocs'],
  args: {
    title: 'Ocean Explorer',
    eyebrow: 'Coastal Expeditions',
    eyebrowHref: '#',
    image: `${BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'Rooftops at dusk',
    description,
    variant: 'compact',
  },
  argTypes: {
    title: { control: 'text', description: "The page's h1. Rendered as HTML." },
    eyebrow: {
      control: 'text',
      description:
        'Small caption above the title, e.g. the parent cruise line.',
    },
    eyebrowHref: {
      control: 'text',
      description: 'Turns the eyebrow into an underlined link.',
    },
    image: { control: 'text', description: 'Hero image URL.' },
    imageAlt: { control: 'text', description: 'Hero image alt text.' },
    imagePriority: {
      control: 'boolean',
      description: 'Load the hero image eagerly with high fetch priority.',
    },
    description: {
      control: 'text',
      description: 'Pre-rendered rich-text description under the share bar.',
    },
    shareButtons: {
      control: 'check',
      options: ['facebook', 'x', 'instagram', 'link'],
      description: 'Share buttons to show. Empty hides the share bar.',
    },
    shareUrl: {
      control: 'text',
      description: 'URL to share. Omit to use the current page.',
    },
    variant: {
      control: 'inline-radio',
      options: ['compact', 'spacious'],
      description:
        '`compact` (ship profile): 32px title→image gap, landscape image at every width. `spacious` (cruise line): 96px gap, square image capped at 361px below 1024px.',
    },
  },
} satisfies Meta<typeof DetailHero>

export default meta
type Story = StoryObj<typeof meta>

/** Ship-profile layout: linked eyebrow, tight title→image spacing. */
export const Compact: Story = {}

/** Cruise-line layout: no eyebrow, roomier spacing, square image on mobile. */
export const Spacious: Story = {
  args: {
    title: 'Coastal Expeditions',
    eyebrow: '',
    eyebrowHref: '',
    variant: 'spacious',
    description: `<p>Small ships, slow itineraries and landings most larger vessels can't reach — from glacier fjords to quiet island harbours.</p>`,
  },
}

/** The `media` slot swaps the single image for a gallery. */
export const WithGallery: Story = {
  render: (args) => ({
    components: { DetailHero, ImageGallery },
    setup() {
      const images = [
        {
          url: `${BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
          alt: 'Rooftops at dusk',
        },
        {
          url: `${BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
          alt: 'A boat on the water',
        },
        {
          url: `${BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
          alt: 'A market fruit stall',
        },
      ]
      return { args, images }
    },
    template: `
      <DetailHero v-bind="args">
        <template #media>
          <ImageGallery :images="images" label="Ship photo gallery" />
        </template>
      </DetailHero>`,
  }),
  args: { image: '' },
}
