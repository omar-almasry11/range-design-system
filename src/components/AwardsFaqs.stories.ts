import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsFaqs from './AwardsFaqs.vue'

const meta = {
  title: 'Features/Awards/AwardsFaqs',
  component: AwardsFaqs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The awards FAQs: the whole block folds under its big heading (closed to start, per Figma), and each question inside opens on its own.',
      },
    },
  },
  args: {
    title: 'FAQs',
    items: [
      {
        question: 'Who can enter?',
        answerHtml:
          '<p>Travel companies and destinations can enter in one or more categories.</p>',
      },
      {
        question: 'How much does it cost to enter?',
        answerHtml:
          '<p>A single entry is US$500, or enter unlimited categories for US$1,000.</p>',
      },
      {
        question: 'Who votes?',
        answerHtml: '<p>Travel advisors and travelers.</p>',
      },
    ],
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1128px;padding:32px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardsFaqs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
