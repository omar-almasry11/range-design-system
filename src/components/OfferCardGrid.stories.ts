import type { Meta, StoryObj } from '@storybook/vue3-vite'
import OfferCardGrid from './OfferCardGrid.vue'
import { offerFixtures } from './OfferCard.fixtures'

const meta = {
  title: 'Features/Offers/OfferCardGrid',
  component: OfferCardGrid,
  tags: ['autodocs'],
  args: {
    offers: offerFixtures,
    variant: 'listing',
    title: 'Related Offers',
    subtitle: 'Hand-picked extras when you book through a Range advisor.',
    linkText: 'View All Offers',
    linkUrl: '/offers',
    cardHeadingLevel: 'h3',
  },
  argTypes: {
    offers: { control: 'object', description: 'OfferCardItem[]' },
    variant: {
      control: 'inline-radio',
      options: ['listing', 'compact'],
      description: 'Passed to every OfferCard',
    },
    title: { control: 'text', description: 'Optional section heading (h2)' },
    subtitle: { control: 'text', description: 'Optional standfirst' },
    linkText: { control: 'text', description: 'Secondary CTA label' },
    linkUrl: {
      control: 'text',
      description: 'CTA target; the button only renders when set',
    },
    cardHeadingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3', 'h4'],
      description: 'Heading level of each card title',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1300px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof OfferCardGrid>

export default meta
type Story = StoryObj<typeof meta>

/** Hotel / cruise line / ship pages: heading, standfirst and CTA. */
export const RelatedOffers: Story = {}

/** /offers results: cards only — the page supplies its own header and filters. */
export const ResultsList: Story = {
  args: { title: '', subtitle: '', linkUrl: '' },
}

/** Range Best Awards partner page. */
export const AwardsPartnerOffers: Story = {
  args: {
    variant: 'compact',
    title: 'Partner Offers',
    subtitle: '',
    linkText: 'See all offers',
  },
}
