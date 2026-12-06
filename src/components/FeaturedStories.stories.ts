import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FeaturedStories from './FeaturedStories.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const stories = [
  {
    title: 'Quito after dark: plazas, rooftops, and late-night markets',
    href: '/stories/quito-after-dark',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'Quito rooftops at dusk',
    category: 'Ecuador',
    authors: ['Yolanda Escobar'],
  },
  {
    title: 'Crossing the estuary at first light',
    href: '/stories/crossing-the-estuary',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boatman on the water',
    category: 'Adventure',
    authors: ['Maya Chen'],
  },
  {
    title: 'Market mornings: fruit, spice, and street coffee',
    href: '/stories/market-mornings',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Market fruit stall',
    category: 'Food & Drink',
    authors: ['James Ortega', 'Sofia Reyes'],
  },
  {
    title: 'Highland weavers and the craft of colour',
    href: '/stories/highland-weavers',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-ladystanding.jpg`,
    imageAlt: 'A woman in traditional dress',
    category: 'Culture • Craft',
    authors: ['Ana Ruiz'],
  },
]

const meta = {
  title: 'Features/Stories/FeaturedStories',
  component: FeaturedStories,
  tags: ['autodocs'],
  args: {
    stories,
    title: 'Featured Stories',
    subtitle: 'Dispatches from the places our advisors know best.',
    linkText: 'View all Stories',
    linkUrl: '/stories',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1300px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof FeaturedStories>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/**
 * What production actually sends: three stories, a title, and no subtitle or
 * link fields — the adapter supplies the "View all Stories" fallback. Check
 * layout changes against this one, not `Default`.
 */
export const AsAuthoredInContentful: Story = {
  args: {
    title: 'Related Stories',
    subtitle: '',
    stories: stories.slice(0, 3),
  },
}

/** Without a link the CTA drops out at both breakpoints. */
export const WithoutLink: Story = {
  args: { linkText: '', linkUrl: '' },
}

/** Category and byline are both optional per card. */
export const MinimalCards: Story = {
  args: {
    subtitle: '',
    stories: stories.map(({ title, href, image, imageAlt }) => ({
      title,
      href,
      image,
      imageAlt,
    })),
  },
}
