import type { Meta, StoryObj } from '@storybook/vue3-vite'
import EditorialTitle from './EditorialTitle.vue'

const meta = {
  title: 'Content/EditorialTitle',
  component: EditorialTitle,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Main heading. Rendered as HTML.' },
    eyebrow: {
      control: 'text',
      description: 'Uppercase kicker above the title. Rendered as HTML.',
    },
    description: {
      control: 'text',
      description: 'Dek under the title. Rendered as HTML.',
    },
    partnerName: {
      control: 'text',
      description:
        'Partner-integrated content: renders "Range x Partner" above the eyebrow.',
    },
    authors: {
      control: 'object',
      description: 'Byline authors `{ name, href? }[]`, joined with "and".',
    },
    date: {
      control: 'text',
      description: 'Pre-formatted date shown after the byline.',
    },
    variant: {
      control: 'inline-radio',
      options: ['story', 'offer'],
      description:
        '`story`: wide rhythm, 48px title at ≤1024px. `offer`: tight rhythm, type-display-3 scale throughout.',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h1', 'h2'],
      description: 'Heading element for the title.',
    },
    titleMaxWidth: {
      control: 'text',
      description: 'CSS max-width of the title. Defaults to 860px / 856px.',
    },
  },
  args: {
    eyebrow: 'Kyoto',
    title: 'Slow Mornings in the Old Capital',
    description:
      'Temple gardens, quiet tea houses and the small rituals that make a return visit feel new.',
    authors: [{ name: 'Range Editors', href: '#' }],
    date: 'October 1, 2026',
    variant: 'story',
    headingLevel: 'h1',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1440px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof EditorialTitle>

export default meta
type Story = StoryObj<typeof meta>

/** Story and listicle openers. */
export const StoryOpener: Story = {}

/** Two authors, as on co-written stories. */
export const TwoAuthors: Story = {
  args: {
    authors: [
      { name: 'Range Editors', href: '#' },
      { name: 'Guest Contributor', href: '#' },
    ],
  },
}

/** Partner-integrated content. */
export const PartnerContent: Story = {
  args: { partnerName: 'Partner Hotels' },
}

/** Offer detail opener: location kicker and title only. */
export const Offer: Story = {
  args: {
    variant: 'offer',
    eyebrow: 'Mykonos, Greece',
    title: 'Three Nights by the Aegean',
    description: '',
    authors: [],
    date: '',
  },
}
