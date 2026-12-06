import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CtaBanner from './CtaBanner.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

// No live HubSpot form in the public Storybook (see CtaModalForm.stories.ts).
const TRIP_MODAL = {
  portalId: '',
  formId: '',
  title: 'Start planning your dream trip',
  description:
    'Tell us where you would like to go and a travel advisor will design a one-of-a-kind trip around you.',
}

const meta = {
  title: 'Action/CtaBanner',
  component: CtaBanner,
  tags: ['autodocs'],
  args: {
    variant: 'image',
    title: 'Start planning your trip today',
    text: 'Get in touch with a travel advisor to shape your next journey.',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'City rooftops at dusk',
    headingLevel: 'h2',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['image', 'panel', 'bar'],
      description:
        '`image` copy + large image, `panel` 4:1 colour band, `bar` full-bleed charcoal strip',
    },
    title: { control: 'text', description: 'Headline (rendered as HTML)' },
    text: {
      control: 'text',
      description: 'Supporting copy under the headline (rendered as HTML)',
    },
    image: { control: 'text', description: '`image` variant only' },
    imageAlt: { control: 'text', description: 'Alt text for the image' },
    ctaText: {
      control: 'text',
      description: 'Action label; without it no built-in action renders',
    },
    ctaHref: {
      control: 'text',
      description: 'Renders the action as a link (ignored when `modal` is set)',
    },
    modal: {
      control: 'object',
      description:
        'CtaModalForm options; makes the action open a HubSpot form modal',
    },
    backgroundColor: {
      control: 'color',
      description: "Overrides the variant's background colour",
    },
    textColor: {
      control: 'color',
      description: "Overrides the variant's text colour",
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3', 'p'],
      description: 'Element used for the headline',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible name for the banner region',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="display:flex;justify-content:center;padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof CtaBanner>

export default meta
type Story = StoryObj<typeof meta>

/** Copy beside an image, the action opening the trip-enquiry modal. */
export const Image: Story = {
  args: {
    textColor: '#000000',
    ctaText: 'Contact an advisor',
    modal: TRIP_MODAL,
  },
}

/** The travel guide / story category version: no action. */
export const ImageWithoutAction: Story = {
  args: {
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boat crossing the estuary',
  },
}

/** The homepage `call-to-action` band with the arrow modal trigger. */
export const Panel: Story = {
  args: {
    variant: 'panel',
    text: '',
    image: '',
    ctaText: 'Contact an advisor',
    modal: { ...TRIP_MODAL, variant: 'arrow', headerStyle: 'display' },
  },
}

/** A full-bleed strip with a link CTA. */
export const Bar: Story = {
  args: {
    variant: 'bar',
    title: 'Want to explore more destinations?',
    text: '',
    image: '',
    ctaText: 'Browse guides',
    ctaHref: '/travel-guides',
  },
  decorators: [() => ({ template: '<div style="width:100%"><story /></div>' })],
}
