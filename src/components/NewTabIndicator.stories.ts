import type { Meta, StoryObj } from '@storybook/vue3-vite'
import NewTabIndicator from './NewTabIndicator.vue'

const meta = {
  title: 'Content/NewTabIndicator',
  component: NewTabIndicator,
  tags: ['autodocs'],
  render: () => ({
    components: { NewTabIndicator },
    template: `
      <div style="display:flex; flex-direction:column; gap:24px; padding:48px 16px; color:#020617">
        <a href="#" target="_blank" style="font-family:'fields',sans-serif; font-size:32px; color:inherit; text-decoration:underline; text-decoration-thickness:1px">North American Travel Journalists Association (NATJA)<NewTabIndicator size="heading" /></a>
        <a href="#" target="_blank" style="font-family:'canada-type-gibson',sans-serif; font-size:16px; color:inherit; text-decoration:underline; text-decoration-thickness:1px">Photo Essay — “Postcards from Antarctica,” Michael George<NewTabIndicator /></a>
      </div>`,
  }),
} satisfies Meta<typeof NewTabIndicator>

export default meta
type Story = StoryObj<typeof meta>

/** Last thing inside a link that opens a new tab. `size="heading"` on large headings, the default on body-size text. */
export const InLinks: Story = {}
