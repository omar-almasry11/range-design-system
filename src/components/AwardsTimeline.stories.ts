import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsTimeline from './AwardsTimeline.vue'

const meta = {
  title: 'Features/Awards/AwardsTimeline',
  component: AwardsTimeline,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The awards calendar: numbered steps joined by a rule, three across on desktop and a vertical list on mobile.',
      },
    },
  },
  args: {
    steps: [
      {
        title: 'Entry period',
        date: 'September 21 – November 12, 2026',
        descriptionHtml:
          '<p>Travel companies and destinations enter in one or more categories</p>',
      },
      {
        title: 'Voting period',
        date: 'January 11 – February 28, 2027',
        descriptionHtml:
          '<p>Advisors and travelers cast votes for their favorite nominees</p>',
      },
      {
        title: 'Winners announced',
        date: 'July 2027',
        descriptionHtml:
          '<p>Celebrate the winners: watch for a special feature in <i>Range</i> magazine</p>',
      },
    ],
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1128px;padding:32px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardsTimeline>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
