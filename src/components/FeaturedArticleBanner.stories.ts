import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FeaturedArticleBanner from './FeaturedArticleBanner.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Features/Stories/FeaturedArticleBanner',
  component: FeaturedArticleBanner,
  tags: ['autodocs'],
  args: {
    variant: 'magazine',
    href: '/magazines/range',
    title: 'Range Magazine Volume 12',
    ctaText: 'Read the issue',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-ladystanding.jpg`,
    imageAlt: 'A woman in traditional dress',
    headingLevel: 'h2',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['magazine', 'story'],
      description: '`magazine` CTA band or featured advice `story`',
    },
    href: {
      control: 'text',
      description: 'The whole banner links here; without it nothing renders',
    },
    target: {
      control: 'inline-radio',
      options: ['_self', '_blank'],
      description: 'Defaults to `_blank` (magazine) / `_self` (story)',
    },
    eyebrow: {
      control: 'text',
      description: 'Defaults to "Latest Issue" / "Tips & Advice"',
    },
    title: { control: 'text', description: 'Title (HTML)' },
    authors: { control: 'object', description: 'Story only: byline names' },
    ctaText: { control: 'text', description: 'Magazine only: button label' },
    image: { control: 'text', description: 'Image URL' },
    imageAlt: { control: 'text', description: 'Image alt text' },
    backgroundColor: {
      control: 'color',
      description: 'Band colour; defaults to #406941 / #E9D38D',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Heading level of the title',
    },
  },
  decorators: [
    () => ({
      template: '<div style="max-width:1440px; margin:0 auto"><story /></div>',
    }),
  ],
} satisfies Meta<typeof FeaturedArticleBanner>

export default meta
type Story = StoryObj<typeof meta>

/** Homepage magazine call-to-action. */
export const Magazine: Story = {}

/** The featured story at the top of the homepage advice block. */
export const FeaturedStory: Story = {
  args: {
    variant: 'story',
    href: '/stories/packing-light',
    title: 'How to pack light for two weeks in the Andes',
    authors: ['A. Writer', 'B. Editor'],
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boatman on the water',
  },
}
