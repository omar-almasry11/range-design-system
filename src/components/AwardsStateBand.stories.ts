import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsStateBand from './AwardsStateBand.vue'

const meta = {
  title: 'Features/Awards/AwardsStateBand',
  component: AwardsStateBand,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The dark band under the awards hero that says where the awards are: a heading (with the gold sparkle for winners), a line of copy, a button that scrolls to a section on the page, and a live countdown.',
      },
    },
  },
  args: {
    title: 'Voting now open',
    subtitle: 'Cast your vote for your favourite nominees in every category.',
    ctaText: 'Vote now',
    ctaTarget: 'awards-voting-pillars',
    countdownLabel: 'Voting closes in',
    countdownTo: '2027-02-28T23:59:59Z',
  },
} satisfies Meta<typeof AwardsStateBand>

export default meta
type Story = StoryObj<typeof meta>

export const VotingOpen: Story = {}

/** Winners: the sparkle, no button or countdown. */
export const Winners: Story = {
  args: {
    title: '2026 Winners',
    sparkle: true,
    ctaText: '',
    countdownLabel: '',
    countdownTo: '',
  },
}
