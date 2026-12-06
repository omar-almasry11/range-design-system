import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Facebook, Instagram, Share2 } from 'lucide-vue-next'
import IconCircleButton from './IconCircleButton.vue'

const meta = {
  title: 'Action/IconCircleButton',
  component: IconCircleButton,
  tags: ['autodocs'],
  render: (args) => ({
    components: { IconCircleButton, Facebook },
    setup() {
      return { args }
    },
    template:
      '<IconCircleButton v-bind="args"><Facebook aria-hidden="true" /></IconCircleButton>',
  }),
  argTypes: {
    label: {
      control: 'text',
      description: 'Accessible name — required, the button shows only an icon',
    },
    href: {
      control: 'text',
      description: 'When set, renders as an `<a>` tag instead of `<button>`',
    },
    newTab: {
      control: 'boolean',
      description:
        'Opens `href` in a new tab and appends "(opens in a new tab)" to the label',
    },
    inverted: {
      control: 'boolean',
      description: 'Dark circle with a white icon, for dark backgrounds',
    },
  },
  args: {
    label: 'Follow on Facebook',
    href: undefined,
    newTab: false,
    inverted: false,
  },
} satisfies Meta<typeof IconCircleButton>

export default meta
type Story = StoryObj<typeof meta>

/** Light grey circle; turns black with a white icon on hover. */
export const Default: Story = {
  name: 'Default',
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

/** Renders as an external link that opens in a new tab. */
export const AsLink: Story = {
  name: 'As Link (renders as <a>)',
  args: {
    href: 'https://www.instagram.com/',
    newTab: true,
    label: 'Follow on Instagram',
  },
  render: (args) => ({
    components: { IconCircleButton, Instagram },
    setup() {
      return { args }
    },
    template:
      '<IconCircleButton v-bind="args"><Instagram aria-hidden="true" /></IconCircleButton>',
  }),
}

/** Any icon fits the slot. */
export const CustomIcon: Story = {
  name: 'Custom Icon',
  args: { label: 'Share this trip' },
  render: (args) => ({
    components: { IconCircleButton, Share2 },
    setup() {
      return { args }
    },
    template:
      '<IconCircleButton v-bind="args"><Share2 aria-hidden="true" /></IconCircleButton>',
  }),
}
