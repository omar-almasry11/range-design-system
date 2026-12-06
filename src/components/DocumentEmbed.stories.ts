import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DocumentEmbed from './DocumentEmbed.vue'

const meta = {
  title: 'Media/DocumentEmbed',
  component: DocumentEmbed,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "A magazine issue's flip-book reader (`magazines-magazine-opener`, Image Url 2): a responsive iframe 60% as tall as it is wide, never under 326px. Renders nothing without a `src`.",
      },
    },
  },
  args: { src: 'https://example.com', title: 'Range, Volume 7' },
  decorators: [
    () => ({
      template:
        '<div style="padding:32px 16px;max-width:1128px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof DocumentEmbed>

export default meta
type Story = StoryObj<typeof meta>

/** The reader frame (example.com stands in for the issue). */
export const Default: Story = {}
