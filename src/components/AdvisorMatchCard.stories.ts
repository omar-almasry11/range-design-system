import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AdvisorMatchCard from './AdvisorMatchCard.vue'
import { PHOTOS } from './stories/photos'
const cruiseImage = `${PHOTOS}/awards/winner-river-cruise.jpg`
const hotelImage = `${PHOTOS}/awards/story-boutique-hotel.jpg`

const meta = {
  title: 'Features/Homepage/AdvisorMatchCard',
  component: AdvisorMatchCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'One card of the AdvisorMatchShowcase: a specialization image with an outlined tag and, when there is one, a featured advisor (portrait and name) linking to their profile. The portrait turns to colour on hover. Width comes from the parent; the card keeps an 11:12 ratio.',
      },
    },
  },
  decorators: [
    () => ({ template: '<div style="max-width: 420px"><story /></div>' }),
  ],
  args: {
    tag: 'Cruise',
    image: cruiseImage,
    imageAlt: 'River cruise ship at sunset',
    // Placeholder advisor — not a real person.
    advisor: {
      name: 'Sam Okafor',
      href: '/advisor/example',
      photo: hotelImage,
    },
  },
  argTypes: {
    tag: { control: 'text', description: 'The specialization tag' },
    image: { control: 'text' },
    imageAlt: {
      control: 'text',
      description:
        'Used on image-only cards; inside a link the image is decorative',
    },
    advisor: {
      control: 'object',
      description: '`{ name, href, photo }`, or null for an image-only card',
    },
    priority: { control: 'boolean', description: 'Load the image eagerly' },
  },
} satisfies Meta<typeof AdvisorMatchCard>

export default meta
type Story = StoryObj<typeof meta>

/** With a featured advisor: the whole card links to their profile. */
export const WithAdvisor: Story = {}

/** No portrait: initials instead. */
export const WithoutPhoto: Story = {
  args: {
    advisor: { name: 'Sam Okafor', href: '/advisor/example', photo: null },
  },
}

/** The photo fails to load (e.g. a broken portal path): initials instead. */
export const BrokenPhoto: Story = {
  args: {
    advisor: {
      name: 'Sam Okafor',
      href: '/advisor/example',
      photo: '/missing-advisor-photo.jpg',
    },
  },
}

/** Fallback when no featured advisor is available: not a link. */
export const ImageOnly: Story = {
  args: { advisor: null },
}
