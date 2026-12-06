import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SocialFollowLinks from './SocialFollowLinks.vue'

const meta = {
  title: 'Action/SocialFollowLinks',
  component: SocialFollowLinks,
  tags: ['autodocs'],
  render: (args) => ({
    components: { SocialFollowLinks },
    setup() {
      return { args }
    },
    template: '<SocialFollowLinks v-bind="args" />',
  }),
  argTypes: {
    networks: {
      control: 'check',
      options: ['facebook', 'instagram', 'pinterest', 'tiktok', 'youtube', 'x'],
      description:
        "Networks to show, in order. Range's own accounts are the default URLs; `x` needs a URL in `urls`.",
    },
    urls: {
      control: 'object',
      description: 'Profile URLs per network, overriding Range’s own accounts',
    },
    labels: {
      control: 'object',
      description: 'Accessible names per network',
    },
    inverted: {
      control: 'boolean',
      description: 'Icon circles for dark backgrounds',
    },
    spacing: {
      control: 'inline-radio',
      options: ['s', 'sm', 'm'],
      description: 'Gap between icons: `s` 8px, `sm` 12px, `m` 16px',
    },
  },
  args: {
    networks: ['facebook', 'instagram', 'pinterest', 'tiktok', 'youtube'],
    inverted: false,
    spacing: 'sm',
  },
} satisfies Meta<typeof SocialFollowLinks>

export default meta
type Story = StoryObj<typeof meta>

/** Site footer: every Range account. */
export const Footer: Story = {
  name: 'Footer (all networks)',
  args: { spacing: 'm' },
}

/** Home page "Follow Us" block: Instagram and Facebook only. */
export const FollowUs: Story = {
  name: 'Follow Us (Instagram + Facebook)',
  args: { networks: ['instagram', 'facebook'], spacing: 's' },
}

export const Inverted: Story = {
  name: 'Inverted',
  args: { inverted: true },
  decorators: [
    () => ({
      template:
        '<div class="flex justify-center bg-neutral-100 p-12"><story /></div>',
    }),
  ],
}

/** Someone else's profiles, e.g. a travel writer's page. */
export const CustomProfiles: Story = {
  name: 'Custom Profiles',
  args: {
    networks: ['x', 'instagram'],
    urls: {
      x: 'https://x.com/',
      instagram: 'https://www.instagram.com/',
    },
    labels: {
      x: 'Travel writer on X',
      instagram: 'Travel writer on Instagram',
    },
    spacing: 'm',
  },
}
