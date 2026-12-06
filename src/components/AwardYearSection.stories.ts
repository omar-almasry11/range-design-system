import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardYearSection from './AwardYearSection.vue'
import { awardYear } from './awards.fixtures'

const meta = {
  title: 'Features/Awards/AwardYearSection',
  component: AwardYearSection,
  tags: ['autodocs'],
  args: {
    year: awardYear,
    stickyTop: '0px',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1200px; margin:0 auto; padding:0 16px 600px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardYearSection>

export default meta
type Story = StoryObj<typeof meta>

/** Scroll the canvas: the year sticks while its awards pass. Stacks below 768px. */
export const Default: Story = {}

export const SingleOrganization: Story = {
  args: {
    year: {
      ...awardYear,
      awardCount: 4,
      organizations: awardYear.organizations.slice(0, 1),
    },
  },
}
