import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FeaturedTravelGuide from './FeaturedTravelGuide.vue'
import type { FeaturedTravelGuideItem } from './FeaturedTravelGuide.vue'
import { PHOTOS } from './stories/photos'

// Real travel guide card images from Contentful.
const CDN = PHOTOS

const london: FeaturedTravelGuideItem = {
  name: 'London',
  href: '/travel-guides/london',
  image: `${CDN}/cityhubpage_images/guidehubpage_london.jpg`,
}

const marrakech: FeaturedTravelGuideItem = {
  name: 'Marrakech',
  href: '/travel-guides/marrakech',
  image: `${CDN}/cityhubpage_images/guidehubpage_marrakesh.jpg`,
}

const meta = {
  title: 'Features/Travel Guides/FeaturedTravelGuide',
  component: FeaturedTravelGuide,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    guide: {
      control: 'object',
      description:
        '`{ name, href, image, imageAlt }` — the one featured guide.',
    },
    variant: {
      control: 'inline-radio',
      options: ['spotlight', 'compact'],
      description:
        '`spotlight` black band with a portrait ImageCard · `compact` a single ruled row (RuledPromoLink).',
    },
    eyebrow: {
      control: 'text',
      description: 'spotlight: line above the title (HTML).',
    },
    title: {
      control: 'text',
      description:
        'spotlight: headline (HTML). Empty → "Planning a trip to {name}?".',
    },
    description: {
      control: 'text',
      description: 'spotlight: supporting copy (HTML).',
    },
    ctaText: {
      control: 'text',
      description: 'spotlight: guide button. Empty → "View {name} guide".',
    },
    allGuidesText: {
      control: 'text',
      description: 'spotlight: second button label.',
    },
    allGuidesHref: {
      control: 'text',
      description: 'spotlight: second button link. Empty hides the button.',
    },
    compactTitle: {
      control: 'text',
      description: 'compact: row title. Empty → "{name} Travel Guide".',
    },
    headingLevel: { control: 'inline-radio', options: ['h2', 'h3'] },
  },
  args: {
    guide: london,
    variant: 'spotlight',
  },
} satisfies Meta<typeof FeaturedTravelGuide>

export default meta
type Story = StoryObj<typeof meta>

/** Black band with the guide as a portrait image card, as on the hotels page. */
export const Spotlight: Story = {}

/** The same section on a phone: copy, stacked buttons, then the image. */
export const SpotlightMobile: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}

/** Another guide; title, button label and row title all follow the name. */
export const OtherGuide: Story = {
  args: { guide: marrakech },
}

/** Without the "View all guides" button. */
export const SingleAction: Story = {
  args: { allGuidesHref: '' },
}

/** The single-row version for other pages (RuledPromoLink). */
export const Compact: Story = {
  args: { variant: 'compact' },
}

/** Both versions together, in page order. */
export const BothVariants: Story = {
  render: () => ({
    components: { FeaturedTravelGuide },
    setup: () => ({ london, marrakech }),
    template: `
      <div>
        <FeaturedTravelGuide :guide="london" />
        <FeaturedTravelGuide :guide="marrakech" variant="compact" />
      </div>`,
  }),
}
