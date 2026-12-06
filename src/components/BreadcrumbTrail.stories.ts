import type { Meta, StoryObj } from '@storybook/vue3-vite'
import BreadcrumbTrail from './BreadcrumbTrail.vue'

const meta = {
  title: 'Navigation/BreadcrumbTrail',
  component: BreadcrumbTrail,
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: 'object',
      description:
        '`{ label, href? }[]` from the root to the current page. The last item is marked `aria-current="page"`.',
    },
    mobile: {
      control: 'inline-radio',
      options: ['collapse', 'hide'],
      description:
        'Below 1024px: `collapse` keeps the first and last crumbs, `hide` hides the trail.',
    },
  },
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Stories', href: '/stories' },
      { label: 'Adventure', href: '/stories-themes/adventure' },
      { label: 'Island Hopping', href: '#' },
    ],
    mobile: 'collapse',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1440px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof BreadcrumbTrail>

export default meta
type Story = StoryObj<typeof meta>

/** Collapses to "first / current" on mobile. */
export const Default: Story = {}

/** Hidden entirely below 1024px. */
export const HiddenOnMobile: Story = {
  args: { mobile: 'hide' },
}

/** Current page as plain text (no link). */
export const CurrentAsText: Story = {
  args: {
    items: [{ label: 'Home', href: '/' }, { label: 'Contact Us' }],
  },
}
