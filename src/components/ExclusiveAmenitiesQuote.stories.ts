import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ExclusiveAmenitiesQuote from './ExclusiveAmenitiesQuote.vue'

const meta = {
  title: 'Features/Hotels/ExclusiveAmenitiesQuote',
  component: ExclusiveAmenitiesQuote,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Under the intro on hotel, cruise line and ship profiles: the green Ensemble Exclusive card beside the "Get your Quote" form (a FormPanel). Without amenities the form sits alone, centred. The stories show the form frame without loading HubSpot.',
      },
    },
  },
  args: {
    amenities: [
      'Daily breakfast for two',
      'US$100 resort credit',
      'Room upgrade on arrival, subject to availability',
    ],
    form: { title: 'Get your Quote' },
  },
  decorators: [
    () => ({ template: '<div style="padding:32px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof ExclusiveAmenitiesQuote>

export default meta
type Story = StoryObj<typeof meta>

/** Amenities beside the form. */
export const WithAmenities: Story = {}

/** No amenities: the form alone, centred. */
export const FormOnly: Story = { args: { amenities: [] } }
