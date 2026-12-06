import type { Meta, StoryObj } from '@storybook/vue3-vite'
import EditorialQuote from './EditorialQuote.vue'

const meta = {
  title: 'Content/EditorialQuote',
  component: EditorialQuote,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description:
        'Quote as HTML (convert Contentful rich text with `documentToHtmlString` first).',
    },
    attribution: {
      control: 'text',
      description: 'Shown under the quote.',
    },
    variant: {
      control: 'inline-radio',
      options: ['statement', 'pull', 'inline'],
      description:
        '`statement`: brand-colour band, large white type. `pull`: italic quote with attribution. `inline`: in-story content break.',
    },
  },
  args: {
    text: '<p>The best journeys are the ones that change how you see the place you come home to.</p>',
    attribution: 'By Range Travel',
    variant: 'pull',
  },
} satisfies Meta<typeof EditorialQuote>

export default meta
type Story = StoryObj<typeof meta>

/** Italic pull quote with an attribution. */
export const Pull: Story = {}

/** Homepage mission statement band. */
export const Statement: Story = {
  args: {
    variant: 'statement',
    attribution: '',
    text: '<p>Travel advisors who know the world, and know you.</p>',
  },
}

/** In-story content break. */
export const Inline: Story = {
  args: {
    variant: 'inline',
    attribution: '',
    text: '<p>By the third morning the island had slowed us down to its own pace, and we were glad of it.</p>',
  },
}
