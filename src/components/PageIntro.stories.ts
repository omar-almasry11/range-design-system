import type { Meta, StoryObj } from '@storybook/vue3-vite'
import PageIntro from './PageIntro.vue'

const meta = {
  title: 'Hero & Opener/PageIntro',
  component: PageIntro,
  tags: ['autodocs'],
  args: {
    title: 'Awards',
    subtitle:
      'Explore the latest press coverage, industry highlights, and media mentions featuring Range by Ensemble',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1200px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof PageIntro>

export default meta
type Story = StoryObj<typeof meta>

/** Left-aligned page title with a standfirst. */
export const Default: Story = {}

/** Title only. */
export const WithoutSubtitle: Story = {
  args: { subtitle: '' },
}
