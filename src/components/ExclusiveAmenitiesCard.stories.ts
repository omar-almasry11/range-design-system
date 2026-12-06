import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ExclusiveAmenitiesCard from './ExclusiveAmenitiesCard.vue'

const meta = {
  title: 'Features/Hotels/ExclusiveAmenitiesCard',
  component: ExclusiveAmenitiesCard,
  tags: ['autodocs'],
  argTypes: {
    amenities: {
      control: 'object',
      description: 'One item shows as a sentence',
    },
    title: { control: 'text' },
    dividers: { control: 'boolean', description: 'Rules between list items' },
  },
  args: {
    amenities: [
      'US$100 resort credit per stay*',
      'Early check-in and late check-out*',
      'Room category upgrade*',
      'Daily breakfast for two',
    ],
    dividers: true,
  },
  decorators: [
    () => ({
      template: '<div style="width: min(100%, 523px)"><story /></div>',
    }),
  ],
} satisfies Meta<typeof ExclusiveAmenitiesCard>

export default meta
type Story = StoryObj<typeof meta>

/** Hotels: several amenities split by rules. */
export const Default: Story = {}

/** The same list without the rules. */
export const WithoutDividers: Story = {
  args: { dividers: false },
}

/** Only one line of copy: shown as a sentence, never with rules. */
export const Sentence: Story = {
  args: {
    amenities: [
      'Enjoy exclusive onboard credits and amenities on select sailings when you book through an Ensemble travel advisor.',
    ],
  },
}

/** No amenities yet: the badge and heading on their own. */
export const HeadingOnly: Story = {
  args: { amenities: [] },
}
