import type { Meta, StoryObj } from '@storybook/vue3-vite'
import StickyCtaBar from './StickyCtaBar.vue'

const meta = {
  title: 'Overlay/StickyCtaBar',
  component: StickyCtaBar,
  tags: ['autodocs'],
  args: {
    title: 'Submit your nomination today',
    ctaText: 'Enter Now',
    ctaHref: '#nomination-form',
    visible: true,
  },
  // The bar is position: fixed, so it pins to the preview viewport rather than
  // flowing in the canvas. The tall spacer gives it something to sit over.
  decorators: [
    () => ({
      template: '<div style="min-height:420px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof StickyCtaBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hidden: Story = {
  args: { visible: false },
}

/**
 * Contentful copy is unconstrained, so a headline longer than the design
 * accounts for will wrap and grow the bar past its intended height.
 */
export const LongTitle: Story = {
  args: {
    title:
      'Submit your nomination today and join the inaugural Range Best Awards',
  },
}
