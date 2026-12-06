import type { Meta, StoryObj } from '@storybook/vue3-vite'
import HomepageHero from './HomepageHero.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const side = (title: string, file: string, category: string) => ({
  title,
  href: `/stories/${title.toLowerCase().replace(/\s+/g, '-')}`,
  image: `${IMAGE_BASE}/${file}`,
  imageAlt: title,
  category,
  authors: ['Range Editors'],
})

const meta = {
  title: 'Features/Homepage/HomepageHero',
  component: HomepageHero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          "The top of the homepage: the lead story in the centre with two stories on each side. On desktop the lead and the side columns share one grid cell and all start 7.25rem down, where the animated Range wordmark comes to rest (RangeHeaderLogoStore.ts). On mobile the lead comes first and the side stories follow two to a row. Fed by HeroSection from the first five of the section's featured stories (`storyHero` and `storyCards` in utils/storyCards.ts).",
      },
    },
  },
  args: {
    lead: {
      title: 'Three Days in the Andes',
      href: '/stories/three-days-in-the-andes',
      image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
      imageAlt: 'Rooftops at dusk below the mountains',
      category: 'Ecuador',
      description:
        'Colonial plazas, cloud forest lodges and a market town worth the early start.',
      authors: ['Range Editors'],
    },
    stories: [
      side(
        'Crossing the Estuary',
        'ecuador-yolandadscobarjimenez-manonboat.jpg',
        'Itinerary',
      ),
      side(
        'Market Morning',
        'ecuador-yolandadscobarjimenez-cityscape.jpg',
        'Food & Drink',
      ),
      side(
        'Into the Cloud Forest',
        'ecuador-yolandadscobarjimenez-manonboat.jpg',
        'Adventure',
      ),
      side(
        'A Quiet Hacienda',
        'ecuador-yolandadscobarjimenez-cityscape.jpg',
        'Hotels',
      ),
    ],
    headingLevel: 'h2',
  },
  argTypes: {
    lead: {
      control: 'object',
      description:
        'The centre story: title, href, image, imageAlt, category, description, authors.',
    },
    stories: {
      control: 'object',
      description:
        'The side stories. The first two go in the left column, the next two in the right; any more are ignored.',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description:
        "The lead's title tag; the side stories are one level below.",
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1344px;margin:0 auto;padding:0 16px 48px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof HomepageHero>

export default meta
type Story = StoryObj<typeof meta>

/** Lead story and four side stories, as on the homepage. */
export const Default: Story = {}

/** Only a lead story: the side columns are left out. */
export const LeadOnly: Story = {
  args: { stories: [] },
}
