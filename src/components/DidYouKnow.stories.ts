import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DidYouKnow from './DidYouKnow.vue'

const meta = {
  title: 'Features/Hotels/DidYouKnow',
  component: DidYouKnow,
  tags: ['autodocs'],
  args: {
    content:
      '<p>The resort is home to one of Cozumel’s largest stretches of swimmable beach.</p>',
  },
  decorators: [
    () => ({
      template:
        '<div style="display:flex; justify-content:center; padding:64px 24px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof DidYouKnow>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** A cruise line's Did You Know highlight carries its own headline. */
export const WithHeadline: Story = {
  args: {
    headline: 'An Exceptional Crew-to-guest Ratio',
    content:
      '<p>Aqua Expeditions is distinguished by its exceptional 1:1 crew-to-guest ratio, allowing for deeply personalized service.</p>',
  },
}
