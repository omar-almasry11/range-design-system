import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ArrowLabel from './ArrowLabel.vue'

const meta = {
  title: 'Action/ArrowLabel',
  component: ArrowLabel,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text', description: 'Label text' },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Pairs the type, arrow size and hover nudge',
    },
    as: {
      control: 'inline-radio',
      options: ['span', 'h2', 'h3'],
      description: 'Element for the text',
    },
  },
  args: {
    text: 'View this offer',
    size: 'sm',
    as: 'span',
  },
  // ArrowLabel isn't a link; it nudges when the link around it is hovered.
  render: (args) => ({
    components: { ArrowLabel },
    setup: () => ({ args }),
    template:
      '<a href="#" class="block text-primary no-underline" @click.prevent><ArrowLabel v-bind="args" /></a>',
  }),
} satisfies Meta<typeof ArrowLabel>

export default meta
type Story = StoryObj<typeof meta>

/** The "View this offer" link in FeaturedOffersShowcase. Hover to nudge. */
export const Small: Story = {}

/** The RuledPromoLink title: a heading at the large size. */
export const LargeHeading: Story = {
  args: {
    text: 'Find out the best time to visit the Galápagos',
    size: 'lg',
    as: 'h3',
  },
}

/** The "View ship →" end of a RuledPromoLink row, beside a large title. */
export const Medium: Story = {
  args: { text: 'View ship', size: 'md' },
}
