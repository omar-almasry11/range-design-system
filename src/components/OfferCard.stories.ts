import type { Meta, StoryObj } from '@storybook/vue3-vite'
import OfferCard from './OfferCard.vue'
import { offerFixtures } from './OfferCard.fixtures'

const meta = {
  title: 'Features/Offers/OfferCard',
  component: OfferCard,
  tags: ['autodocs'],
  args: { ...offerFixtures[1], variant: 'listing', headingLevel: 'h3' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['listing', 'compact'],
      description:
        '`listing` (/offers, related offers) or `compact` (Range Best Awards partner offers)',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3', 'h4'],
      description: 'Heading level of the offer name',
    },
    name: { control: 'text', description: 'Offer name; links to `href`' },
    href: { control: 'text', description: 'Offer detail URL' },
    image: { control: 'text', description: 'Card image URL' },
    imageAlt: { control: 'text', description: 'Image alt text' },
    partner: { control: 'text', description: 'Partner eyebrow' },
    dateRange: {
      control: 'text',
      description: 'Pre-formatted travel window (HTML)',
    },
    duration: {
      control: 'text',
      description: 'Shown as "(duration)" after the dates',
    },
    route: { control: 'text', description: 'Itinerary row' },
    ship: { control: 'text', description: 'Ship row — cruise offers only' },
    destination: { control: 'text', description: 'Destination row' },
    summaryHtml: { control: 'text', description: 'Listing teaser (HTML)' },
    ensembleExclusive: {
      control: 'boolean',
      description:
        'Shows the Ensemble Exclusive seal (listing) or pill (compact)',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="width:400px; padding:48px 16px; background:#f5f5f5"><story /></div>',
    }),
  ],
} satisfies Meta<typeof OfferCard>

export default meta
type Story = StoryObj<typeof meta>

/** The /offers listing card: natural-height image and the circular seal. */
export const Listing: Story = {
  args: { ...offerFixtures[0], variant: 'listing' },
}

/** A cruise offer: route, ship and destination rows. */
export const ListingCruise: Story = {}

/** Range Best Awards partner offers: fixed 238px image and the pill badge. */
export const Compact: Story = {
  args: { ...offerFixtures[0], variant: 'compact' },
}
