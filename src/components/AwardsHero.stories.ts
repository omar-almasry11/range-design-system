import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsHero from './AwardsHero.vue'
import AwardsStateBand from './AwardsStateBand.vue'
import { PHOTOS } from './stories/photos'

const meta = {
  title: 'Features/Awards/AwardsHero',
  component: AwardsHero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The Range Best Awards hero: a full-bleed photo or looping video with the awards badge overlapping its bottom edge into the AwardsStateBand below. On desktop the two share one screen.',
      },
    },
  },
  args: {
    image: `${PHOTOS}/awards/hero-ocean.jpg`,
    badge: `${PHOTOS}/awards/badge-range-best-awards-2027.svg`,
    badgeAlt: 'Range Best Awards 2027',
  },
} satisfies Meta<typeof AwardsHero>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** With the state band it sits on, as on the page. */
export const WithStateBand: Story = {
  render: (args) => ({
    components: { AwardsHero, AwardsStateBand },
    setup: () => ({ args }),
    template: `<AwardsHero v-bind="args" />
      <AwardsStateBand title="Nominations now open" subtitle="Entries are open to travel companies and destinations." cta-text="Enter Now" cta-target="x" countdown-label="Entries close in" countdown-to="2027-01-01T00:00:00Z" />`,
  }),
}
