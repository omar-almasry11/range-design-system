import type { Meta, StoryObj } from '@storybook/vue3-vite'
import HeroExcerpt from './HeroExcerpt.vue'

const html = `<p>Set on a quiet stretch of coastline, this property pairs open-air pavilions with a slow, unhurried rhythm — mornings on the water, long lunches under the palms and evenings spent watching the light fade over the bay.</p>`

const meta = {
  title: 'Hero & Opener/HeroExcerpt',
  component: HeroExcerpt,
  tags: ['autodocs'],
  args: {
    html,
    variant: 'standard',
  },
  argTypes: {
    html: {
      control: 'text',
      description:
        'Pre-rendered rich text (e.g. `renderRichTextWithTargets` output). Nothing renders when empty.',
    },
    variant: {
      control: 'inline-radio',
      options: ['standard', 'lead'],
      description:
        '`standard`: centred type-body-2 at an 80% measure from 1024px (ship, cruise-line and travel-guide heroes). `lead`: 24px light standfirst capped at 860px (hotel hero).',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1280px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof HeroExcerpt>

export default meta
type Story = StoryObj<typeof meta>

/** The excerpt under the ship, cruise-line and travel-guide heroes. */
export const Standard: Story = {}

/** The larger standfirst under the hotel hero. */
export const Lead: Story = {
  args: { variant: 'lead' },
}
