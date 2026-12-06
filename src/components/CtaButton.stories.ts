import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { reactive } from 'vue'
import CtaButton from './CtaButton.vue'

const meta = {
  title: 'Action/CtaButton',
  component: CtaButton,
  tags: ['autodocs'],
  render: (args) => ({
    components: { CtaButton },
    setup() {
      return { args: reactive(args) }
    },
    template: '<CtaButton v-bind="args">{{ args.label }}</CtaButton>',
  }),
  argTypes: {
    href: {
      control: 'text',
      description: 'When set, renders as an `<a>` tag instead of `<button>`',
    },
    inverted: {
      control: 'boolean',
      description:
        'Primary inverted — white border and text on dark backgrounds',
    },
    secondary: {
      control: 'boolean',
      description: 'Secondary — white background with black outline',
    },
    label: {
      control: 'text',
      description: 'Button label text (slot content)',
      table: { category: 'Slot' },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Stretches the button to fill its container width',
    },
    loadMore: {
      control: 'boolean',
      description: 'Load more button',
    },
  },
  args: {
    label: 'Get started',
    inverted: false,
    fullWidth: false,
    secondary: false,
    href: undefined,
  },
} as Meta<typeof CtaButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Default',
}

export const Inverted: Story = {
  name: 'Inverted',
  args: {
    inverted: true,
  },
  decorators: [
    () => ({
      template: '<div class="p-8 bg-primary"><story /></div>',
    }),
  ],
}

export const Secondary: Story = {
  name: 'Secondary',
  args: {
    secondary: true,
  },
}

export const SecondaryInverted: Story = {
  name: 'Secondary Inverted',
  args: {
    secondary: true,
    inverted: true,
  },
  decorators: [
    () => ({
      template: '<div class="p-8 bg-primary"><story /></div>',
    }),
  ],
}
export const AsLink: Story = {
  name: 'As Link (renders as <a>)',
  args: {
    href: '/stories',
    label: 'Learn more',
  } as Story['args'],
}

export const InvertedAsLink: Story = {
  name: 'Inverted As Link',
  args: {
    href: '/stories',
    inverted: true,
  },
  decorators: [
    () => ({
      template: '<div class="p-8 bg-primary"><story /></div>',
    }),
  ],
}

export const FullWidth: Story = {
  name: 'Full Width',
  args: {
    fullWidth: true,
  },
  decorators: [
    () => ({
      template:
        '<div class="w-80 p-4 border border-neutral-200"><story /></div>',
    }),
  ],
}

export const FullWidthInverted: Story = {
  name: 'Full Width Inverted',
  args: {
    fullWidth: true,
    inverted: true,
  },
  decorators: [
    () => ({
      template: '<div class="w-80 p-4 bg-primary"><story /></div>',
    }),
  ],
}

export const LoadMore: Story = {
  name: 'Load More',
  args: {
    loadMore: true,
  },
}

export const LoadMoreInverted: Story = {
  name: 'Load More Inverted',
  args: {
    loadMore: true,
    inverted: true,
  },
  decorators: [
    () => ({
      template: '<div class="w-full p-4 bg-primary"><story /></div>',
    }),
  ],
}
