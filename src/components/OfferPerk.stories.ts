import type { Meta, StoryObj } from '@storybook/vue3-vite'
import OfferPerk from './OfferPerk.vue'

const meta = {
  title: 'Features/Offers/OfferPerk',
  component: OfferPerk,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An offer\'s perk (`offers-offer-ensemble-exclusive`) between two rules: the Ensemble Exclusive seal, or an "Offer" pill for offers that aren\'t exclusive, over the title, the details and a footnote on the 664px column.',
      },
    },
  },
  args: {
    exclusive: true,
    title: 'Ensemble Exclusive Amenities',
    descriptionHtml:
      '<p>Shipboard credit of US$200 per stateroom.</p><p>A bottle of wine and chocolate-covered strawberries on embarkation.</p>',
    footnote:
      'Book with your Ensemble travel advisor to receive these amenities.',
  },
  decorators: [
    () => ({ template: '<div style="padding:96px 16px 32px"><story /></div>' }),
  ],
} satisfies Meta<typeof OfferPerk>

export default meta
type Story = StoryObj<typeof meta>

/** Exclusive to Ensemble: the seal over the top rule. */
export const Exclusive: Story = {}

/** Not exclusive: the "Offer" pill instead. */
export const Offer: Story = {
  args: { exclusive: false, title: 'Offer details' },
}
