import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Section from './Section.vue'
import AdvisorPlanningCallout from './AdvisorPlanningCallout.vue'
import { PHOTOS } from './stories/photos'
const shipIcon = `${PHOTOS}/advisor-callout/ship.svg`
const seashellIcon = `${PHOTOS}/advisor-callout/seashell.svg`
const mapIcon = `${PHOTOS}/advisor-callout/map.svg`
const colorsIcon = `${PHOTOS}/advisor-callout/colors.svg`
const masksIcon = `${PHOTOS}/advisor-callout/masks.svg`
const largePhoto = `${PHOTOS}/awards/winner-river-cruise.jpg`

// The seed phrases (stories/data/homepage-updates.json), with the
// icons uploaded to Contentful alongside them.
const phrases = [
  { text: 'Antarctica cruise', image: shipIcon },
  { text: 'family beach vacation', image: seashellIcon },
  { text: 'road trip through Tuscany', image: mapIcon },
  { text: 'art-filled city break', image: colorsIcon },
  { text: 'Broadway weekend', image: masksIcon },
]

const meta = {
  title: 'Features/Homepage/AdvisorPlanningCallout',
  component: AdvisorPlanningCallout,
  // On the site it sits on a dark Section, which paints the band.
  decorators: [
    () => ({
      components: { Section },
      template: '<Section background="dark"><story /></Section>',
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '"Start planning your … with an Ensemble travel advisor." The phrase fades to the next every few seconds; visitors can pause it with the play/pause button in the top right corner, and it stays still for reduced motion. Each phrase has text and an optional image, shown after the text at the heading\'s text height whatever the file\'s size. In Contentful, each Advisor Planning Callout entry has its own Trip phrases.',
      },
    },
  },
  args: {
    phrases,
    ctaText: 'Find an advisor',
    ctaHref: '/advisors',
    intervalMs: 4000,
  },
  argTypes: {
    phrases: {
      control: 'object',
      description:
        '`{ text, image? }[]` — or plain strings. Shown one at a time with a short fade.',
    },
    ctaText: { control: 'text', description: 'Button label' },
    ctaHref: { control: 'text', description: 'Advisor directory destination' },
    intervalMs: {
      control: 'number',
      description: 'Time per phrase including the crossfade (minimum 2000ms)',
    },
  },
} satisfies Meta<typeof AdvisorPlanningCallout>

export default meta
type Story = StoryObj<typeof meta>

/** The seed phrases, each with its icon. */
export const Default: Story = {}

/** Text-only phrases: the image is optional. */
export const TextOnly: Story = {
  args: { phrases: phrases.map(({ text }) => ({ text })) },
}

/**
 * A large photo instead of an icon: it is still shown at the text's height
 * (on the site, raster uploads are also fetched at a small size).
 */
export const LargeImage: Story = {
  args: { phrases: [{ text: 'Antarctica cruise', image: largePhoto }] },
}

/** Useful for reviewing the longest copy on narrow screens. */
export const LongPhrase: Story = {
  args: { phrases: [phrases[2]], intervalMs: 4000 },
}
