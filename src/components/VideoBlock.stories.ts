import type { Meta, StoryObj } from '@storybook/vue3-vite'
import VideoBlock from './VideoBlock.vue'

const VIDEO = 'https://www.youtube.com/embed/v5QDdxJUo0g'

const meta = {
  title: 'Media/VideoBlock',
  component: VideoBlock,
  tags: ['autodocs'],
  args: {
    url: VIDEO,
    title: 'Life aboard, in two minutes',
    description:
      '<p>From the morning swim stop to dinner on deck, a short look at a week spent sailing between quiet islands.</p>',
    caption: '',
    credits: '',
    variant: 'story',
    videoTitle: '',
  },
  argTypes: {
    url: { control: 'text', description: 'YouTube or Vimeo URL.' },
    title: {
      control: 'text',
      description: 'Optional heading above the player (HTML).',
    },
    description: {
      control: 'text',
      description:
        'Optional HTML under the player. Convert Contentful rich text with `documentToHtmlString` first.',
    },
    caption: {
      control: 'text',
      description: 'Caption under the player (HTML).',
    },
    credits: {
      control: 'text',
      description: 'Credit under the caption (HTML).',
    },
    variant: {
      control: 'inline-radio',
      options: ['story', 'inset'],
      description:
        '`story`: 75% column, left semibold title, responsive player. `inset`: centred heading, framed player with 107px gutters from 1024px.',
    },
    videoTitle: {
      control: 'text',
      description:
        "The iframe's accessible name. Defaults to the title with tags stripped.",
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof VideoBlock>

export default meta
type Story = StoryObj<typeof meta>

/** The story detail video block. */
export const StoryColumn: Story = {}

/** The offer detail video block. */
export const Inset: Story = {
  args: { variant: 'inset', title: 'See the suite' },
}

/** The hotel supplementary video: no heading or copy, a caption instead. */
export const InsetWithCaption: Story = {
  args: {
    variant: 'inset',
    title: '',
    description: '',
    caption: 'A walk through the garden villas.',
    credits: 'Courtesy of the property',
    videoTitle: 'Garden villas',
  },
}
