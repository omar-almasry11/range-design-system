import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardList from './AwardList.vue'
import { awardRows, sparseAwardRows } from './awards.fixtures'

const meta = {
  title: 'Features/Awards/AwardList',
  component: AwardList,
  tags: ['autodocs'],
  args: {
    awards: awardRows,
    variant: 'full',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:892px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardList>

export default meta
type Story = StoryObj<typeof meta>

/** Level | award | tag, with a rule above each row. */
export const Full: Story = {}

/** Missing level or tag keeps the columns aligned; a source link opens in a new tab. */
export const OptionalFields: Story = {
  args: { awards: sparseAwardRows },
}

/** Award text only — used inside the featured carousel. */
export const Compact: Story = {
  args: { variant: 'compact', awards: awardRows.slice(0, 1) },
}
