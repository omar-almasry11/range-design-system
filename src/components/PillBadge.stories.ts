import type { Meta, StoryObj } from '@storybook/vue3-vite'
import PillBadge from './PillBadge.vue'

const meta = {
  title: 'Content/PillBadge',
  component: PillBadge,
  tags: ['autodocs'],
  render: (args) => ({
    components: { PillBadge },
    setup() {
      return { args }
    },
    template: '<PillBadge v-bind="args" />',
  }),
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['outline', 'ensemble-exclusive', 'solid'],
      description:
        '`outline` for plain tags; `ensemble-exclusive` for the solid pill with the Ensemble wordmark',
    },
    label: {
      control: 'text',
      description:
        'Badge text (or use the default slot). Defaults to "Exclusive" for `ensemble-exclusive`.',
    },
  },
  args: {
    variant: 'outline',
    label: 'Mediterranean',
  },
} satisfies Meta<typeof PillBadge>

export default meta
type Story = StoryObj<typeof meta>

/** Outlined tag, e.g. a destination specialty. */
export const Outline: Story = {
  name: 'Outline',
}

/** A wrapped row of tags with a "+N more" overflow tag. */
export const OutlineGroup: Story = {
  name: 'Outline Group',
  render: () => ({
    components: { PillBadge },
    template: `
      <div class="flex flex-wrap gap-sp-s">
        <PillBadge label="Mediterranean" />
        <PillBadge label="Safari" />
        <PillBadge label="River Cruises" />
        <PillBadge label="Japan" />
        <PillBadge label="+3" />
      </div>
    `,
  }),
}

/** Solid pill marking offers that are exclusive to Ensemble. */
export const EnsembleExclusive: Story = {
  name: 'Ensemble Exclusive',
  args: { variant: 'ensemble-exclusive', label: undefined },
}

/** The dark pill with only a label, e.g. "Offer" on an offer's perk. */
export const Solid: Story = {
  name: 'Solid',
  args: { variant: 'solid', label: 'Offer' },
}
