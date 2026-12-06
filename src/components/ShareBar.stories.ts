import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ShareBar from './ShareBar.vue'

const meta = {
  title: 'Action/ShareBar',
  component: ShareBar,
  tags: ['autodocs'],
  render: (args) => ({
    components: { ShareBar },
    setup() {
      return { args }
    },
    template: `<ShareBar v-bind="args" />`,
  }),
  argTypes: {
    buttons: {
      control: 'check',
      options: ['facebook', 'x', 'instagram', 'link'],
      description: 'Which share buttons to display',
    },
    inverted: {
      control: 'boolean',
      description: 'Inverts button colours — white icon on dark background',
    },
    url: {
      control: 'text',
      description:
        'URL to share / copy. Omit to use `window.location.href` at click time.',
    },
  },
  args: {
    buttons: ['facebook', 'x', 'link'],
    inverted: false,
    url: 'https://www.rangebyensemble.com/stories/best-hotels-paris',
  },
} satisfies Meta<typeof ShareBar>

export default meta
type Story = StoryObj<typeof meta>

/**
 * All three buttons — the most common usage on story and detail pages.
 * Use the controls to toggle individual buttons, the inverted flag, or the
 * URL to preview variations such as a single share icon.
 */
export const Default: Story = {
  name: 'Default',
}

/** Inverted — white icons on a dark/primary background. */
export const Inverted: Story = {
  name: 'Inverted (dark background)',
  args: {
    inverted: true,
  },
  decorators: [
    () => ({
      template:
        '<div class="p-12 bg-primary flex justify-center"><story /></div>',
    }),
  ],
}

/**
 * With Instagram enabled. Instagram has no web share-intent URL, so clicking
 * it copies the link to the clipboard (for pasting into a DM/story/post) and
 * opens instagram.com.
 */
export const WithInstagram: Story = {
  name: 'With Instagram',
  args: {
    buttons: ['facebook', 'x', 'instagram', 'link'],
  },
}

/** Explicit URL prop — useful for listicles or pages that pass their own canonical URL. */
export const ExplicitUrl: Story = {
  name: 'Explicit URL prop',
  args: {
    url: 'https://www.rangebyensemble.com/travel-guides/japan',
  },
  render: (args) => ({
    components: { ShareBar },
    setup() {
      return { args }
    },
    template: `
      <div class="p-8 flex flex-col items-center gap-sp-l">
        <ShareBar v-bind="args" />
        <p class="font-secondary text-sm text-neutral-500">
          Sharing: <span class="text-primary">{{ args.url }}</span>
        </p>
      </div>
    `,
  }),
}
