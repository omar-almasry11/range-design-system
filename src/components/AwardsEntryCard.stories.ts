import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsEntryCard from './AwardsEntryCard.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Features/Awards/AwardsEntryCard',
  component: AwardsEntryCard,
  tags: ['autodocs'],
  args: {
    variant: 'nominee',
    title: 'Best Boutique Hotel in South America',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'City rooftops at dusk',
    descriptionHtml:
      '<p>A restored colonial house with twelve rooms, a rooftop terrace and a courtyard that stays quiet even at the height of festival season.</p>',
    ctaHref: '/awards/partners/colonial-house',
    voteState: 'open',
    headingLevel: 'h3',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['nominee', 'winner'],
      description: '`nominee` (voting) or `winner` (results)',
    },
    title: {
      control: 'text',
      description: 'Nomination title or winner name',
    },
    image: { control: 'text', description: 'Card image URL (900:600 crop)' },
    imageAlt: { control: 'text', description: 'Image alt text' },
    description: { control: 'text', description: 'Plain-text description' },
    descriptionHtml: {
      control: 'text',
      description: 'HTML description; wins over `description`',
    },
    year: { control: 'text', description: 'Winner eyebrow year' },
    category: { control: 'text', description: 'Winner eyebrow category' },
    titleLabel: {
      control: 'text',
      description: 'Winner title prefix; empty hides it',
    },
    honourableMentions: {
      control: 'text',
      description: 'Winner only: honourable mentions',
    },
    ctaHref: {
      control: 'text',
      description: 'Partner page (nominee) or story (winner)',
    },
    ctaText: {
      control: 'text',
      description: 'Overrides "Learn More" / "Read Story"',
    },
    voteState: {
      control: 'inline-radio',
      options: ['hidden', 'open', 'submitted'],
      description: 'Nominee only: vote button state',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3', 'h4'],
      description: 'Heading level of the title',
    },
    onVote: { action: 'vote', description: 'Emitted by "Vote Now"' },
  },
  decorators: [
    () => ({
      template:
        '<div style="width:380px; padding:48px 16px; background:#f5f5f5"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardsEntryCard>

export default meta
type Story = StoryObj<typeof meta>

/** Voting open: "Learn More" plus "Vote Now". */
export const Nominee: Story = {}

/** After this visitor voted for this nominee. */
export const NomineeVoteSubmitted: Story = {
  args: { voteState: 'submitted' },
}

/** Voting closed, or the visitor voted for another nominee in the category. */
export const NomineeVotingClosed: Story = {
  args: { voteState: 'hidden' },
}

/** Results: sparkle eyebrow, "Winner:" label, mentions and "Read Story". */
export const Winner: Story = {
  args: {
    variant: 'winner',
    title: 'The Colonial House',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Market fruit stall',
    descriptionHtml: '',
    description:
      'Twelve rooms, a rooftop terrace and breakfast made from the market across the street.',
    year: '2025',
    category: 'Best Boutique Hotel',
    honourableMentions: 'Hillside Lodge, Riverside Inn',
    ctaHref: '/stories/the-colonial-house',
  },
}
