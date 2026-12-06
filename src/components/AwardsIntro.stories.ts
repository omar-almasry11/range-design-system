import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsIntro from './AwardsIntro.vue'
import AwardsTimeline from './AwardsTimeline.vue'

const meta = {
  title: 'Features/Awards/AwardsIntro',
  component: AwardsIntro,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The awards page’s opening statement: a Heading 1 line and a large lead paragraph. Place it in an inset Section.',
      },
    },
  },
  args: {
    title:
      'Introducing the Range Best Awards, an annual program celebrating travel excellence voted on by the people who plan and take the trips: advisors and travelers.',
    bodyHtml:
      '<p><i>Range</i> by Ensemble is your source for destination inspiration and travel expertise, and connects you to advisors who craft one-of-a-kind itineraries.</p>',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1128px;padding:32px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardsIntro>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** With the timeline that follows it on the page. */
export const WithTimeline: Story = {
  render: (args) => ({
    components: { AwardsIntro, AwardsTimeline },
    setup: () => ({
      args,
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
          descriptionHtml: '<p>Celebrate the winners</p>',
        },
      ],
    }),
    template:
      '<div style="display:flex;flex-direction:column;gap:96px"><AwardsIntro v-bind="args" /><AwardsTimeline :steps="steps" /></div>',
  }),
}
