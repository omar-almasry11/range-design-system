import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FeaturedPartnerSlider from './FeaturedPartnerSlider.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const hotels = [
  {
    title: 'A colonial house in the old town',
    href: '/hotels/colonial-house',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'City rooftops at dusk',
    descriptionHtml:
      '<p>Twelve rooms around a quiet courtyard, steps from the main plaza.</p>',
  },
  {
    title: 'A lodge above the market town',
    href: '/hotels/market-lodge',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Market fruit stall',
    descriptionHtml:
      '<p>Mountain views, wood-fired dinners and a Saturday market at the gate.</p>',
  },
]

const experiences = [
  {
    title: 'Dawn on the estuary',
    href: '/experiences/dawn-estuary',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boatman on the water',
    descriptionHtml: '<p>A private boat, a local guide and first light.</p>',
  },
]

const meta = {
  title: 'Features/Partners/FeaturedPartnerSlider',
  component: FeaturedPartnerSlider,
  tags: ['autodocs'],
  args: { slides: hotels, label: 'Hotel', imagePosition: 'alternate' },
  argTypes: {
    slides: { control: 'object', description: 'FeaturedPartnerSlide[]' },
    label: {
      control: 'text',
      description: 'Kicker on every slide: Hotel, Experience, Cruise…',
    },
    imagePosition: {
      control: 'inline-radio',
      options: ['alternate', 'right', 'left'],
      description:
        'Image side from 1024px; `alternate` flips every second slider in a stack',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1440px; margin:0 auto; padding:32px 0; display:flex; flex-direction:column; align-items:center; background:var(--color-accent); border-radius:40px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof FeaturedPartnerSlider>

export default meta
type Story = StoryObj<typeof meta>

/** One fade slider, image on the right. */
export const Default: Story = {}

/** Image on the left from 1024px. */
export const ImageLeft: Story = {
  args: { imagePosition: 'left' },
}

/**
 * The travel guide sponsored block: one slider per category, divided by
 * rules, alternating image side.
 */
export const Stacked: Story = {
  render: (args) => ({
    components: { FeaturedPartnerSlider },
    setup: () => ({ args, experiences }),
    template: `
      <FeaturedPartnerSlider v-bind="args" />
      <FeaturedPartnerSlider :slides="experiences" label="Experience" />
    `,
  }),
}
