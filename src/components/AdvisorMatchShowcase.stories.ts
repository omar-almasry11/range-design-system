import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AdvisorMatchShowcase from './AdvisorMatchShowcase.vue'
import type { AdvisorMatchCard } from './AdvisorMatchShowcase.vue'
import MatchCard from './AdvisorMatchCard.vue'
import seed from './stories/data/homepage-updates.json'
import { PHOTOS } from './stories/photos'
const cruiseImage = `${PHOTOS}/awards/winner-river-cruise.jpg`
const hotelImage = `${PHOTOS}/awards/story-boutique-hotel.jpg`
const alpineImage = `${PHOTOS}/awards/story-alpine-bike.jpg`

// Placeholder advisors — not real people. On the site the cards come from
// AdvisorShowcaseResolver: featured advisors picked at random per request.
const advisor = (name: string, photo: string | null = hotelImage) => ({
  name,
  href: '/advisor/example',
  photo,
})

const advisorCards: AdvisorMatchCard[] = [
  {
    tag: 'Cruise',
    image: cruiseImage,
    imageAlt: 'River cruise ship at sunset',
    advisor: advisor('Sam Okafor'),
  },
  {
    tag: 'Adventure',
    image: alpineImage,
    imageAlt: 'Cyclist on an alpine ridge',
    advisor: advisor('Jordan Ellis'),
  },
  {
    tag: 'Luxury',
    image: hotelImage,
    imageAlt: 'Guest in a boutique hotel lobby',
    advisor: advisor('Riley Chen'),
  },
]

const meta = {
  title: 'Features/Homepage/AdvisorMatchShowcase',
  component: AdvisorMatchShowcase,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Heading and button beside one large card that fades between featured advisors — a specialization image with the advisor who has that specialization, linking to their profile. Visitors can step through it with the arrows at the top of the card and pause it with the button at the bottom; it also pauses on hover and focus, and starts paused for visitors who prefer reduced motion. Built on Splide, like FeaturedPartnerSlider. On the site the cards come from `AdvisorShowcaseResolver`: the advisors picked on the section entry in Contentful, in a random order per request; without enough advisors the remaining cards show the specialization image only.',
      },
    },
  },
  args: {
    heading: 'Plan your dream trip with an Ensemble travel advisor',
    ctaText: 'Find your match',
    ctaHref: '/advisors',
    variant: 'dark',
    interval: 5000,
    cards: advisorCards,
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['dark', 'light'],
      description: '`dark` (default) is a black panel; `light` the cream one.',
    },
    cards: {
      control: 'object',
      description:
        '`{ tag, image, imageAlt, advisor?: { name, href, photo } }[]`. With two or more, the card cycles. A card without `advisor` is image-only and not a link.',
    },
    interval: {
      control: { type: 'number', min: 3000, step: 500 },
      description: 'Milliseconds per card (min 3000).',
    },
    heading: { control: 'text' },
    ctaText: { control: 'text', description: 'Button label' },
    ctaHref: { control: 'text', description: 'Button destination' },
  },
} satisfies Meta<typeof AdvisorMatchShowcase>

export default meta
type Story = StoryObj<typeof meta>

/** The black panel, as in the design. */
export const Dark: Story = {}

/** The cream panel, for pages where a black block would be too heavy. */
export const Light: Story = {
  args: { variant: 'light' },
}

/** Only one featured advisor: the other cards show the image only. */
export const WithImageOnlyFallback: Story = {
  args: {
    cards: [
      advisorCards[0],
      { ...advisorCards[1], advisor: null },
      { ...advisorCards[2], advisor: null },
    ],
  },
}

/** A single card does not cycle, so there is no pause button. */
export const SingleCard: Story = {
  args: { cards: [advisorCards[0]] },
}

/**
 * Review: every specialization switched on for the showcase, with the image
 * from stories/data/homepage-updates.json (a copy of the seed written to
 * Contentful). Specializations without an image yet are listed below.
 */
export const SpecializationImages: Story = {
  name: 'Review: specialization images',
  render: () => ({
    components: { MatchCard },
    setup() {
      const shown = seed.specializations.filter((s) => s.showInCallout)
      const cards = shown
        .filter((s) => s.imageUrl)
        .map((s) => ({
          tag: s.name,
          image: s.imageUrl,
          imageAlt: s.imageAlt,
          advisor: advisor('Advisor Name', null),
        }))
      const missing = shown.filter((s) => !s.imageUrl).map((s) => s.name)
      const hidden = seed.specializations
        .filter((s) => !s.showInCallout)
        .map((s) => s.name)
      return { cards, missing, hidden }
    },
    template: `
      <div class="p-sp-l">
        <div class="grid gap-sp-l" style="grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))">
          <MatchCard v-for="card in cards" :key="card.tag" v-bind="card" />
        </div>
        <div class="pt-sp-l font-secondary text-[0.75rem]">
          <p v-if="missing.length"><strong>No image yet:</strong> {{ missing.join(', ') }}</p>
          <p><strong>Never shown (switched off):</strong> {{ hidden.join(', ') }}</p>
        </div>
      </div>
    `,
  }),
}
