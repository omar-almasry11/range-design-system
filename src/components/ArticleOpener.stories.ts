import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ArticleOpener from './ArticleOpener.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Hero & Opener/ArticleOpener',
  component: ArticleOpener,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['story', 'listicle', 'offer'],
      description:
        '`story` adds a share bar; `listicle` drops it and tightens the bottom margin; `offer` is eyebrow + title over an image gallery',
    },
    title: { control: 'text', description: 'The page h1 (HTML)' },
    eyebrow: {
      control: 'text',
      description:
        'Uppercase line above the title (story topTitle, offer location)',
    },
    description: {
      control: 'text',
      description: 'Standfirst under the title (HTML). Story / listicle only',
    },
    titleMaxWidth: {
      control: 'text',
      description: 'CSS max-width of the title. Story / listicle only',
    },
    authors: {
      control: 'object',
      description: 'Byline authors `{ name, href? }[]`, joined with "and"',
    },
    date: {
      control: 'text',
      description: 'Pre-formatted date after the byline',
    },
    partnerName: {
      control: 'text',
      description:
        'Partner-integrated content: renders the stacked "Range x Partner" mark',
    },
    image: { control: 'text', description: 'Lead image URL' },
    imageAlt: { control: 'text', description: 'Lead image alt text' },
    imageCaption: {
      control: 'text',
      description: 'Caption under the image (HTML)',
    },
    imageCredits: {
      control: 'text',
      description: 'Credits under the caption (HTML)',
    },
    images: {
      control: 'object',
      description: 'Gallery frames for `offer`; falls back to `image`',
    },
    galleryLabel: {
      control: 'text',
      description: 'Accessible name of the offer gallery',
    },
  },
  args: {
    variant: 'story',
    title: 'Five Days on the Ecuadorian Coast',
    eyebrow: 'Adventure',
    description:
      '<p>Fishing villages, cloud forest and long empty beaches — a slow road trip south from Quito.</p>',
    authors: [{ name: 'Range Editors', href: '/authors/range-editors' }],
    date: 'March 4, 2025',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'Quito rooftops at dusk',
    imageCaption: 'Quito from the hills above the old town.',
    imageCredits: 'Photo: Range Travel',
  },
} satisfies Meta<typeof ArticleOpener>

export default meta
type Story = StoryObj<typeof meta>

/** Story pages: byline, full-width lead image and a share bar. */
export const StoryVariant: Story = { name: 'Story' }

/** Partner-integrated story with two authors. */
export const PartnerStory: Story = {
  args: {
    partnerName: 'Partner Name',
    authors: [
      { name: 'Range Editors', href: '/authors/range-editors' },
      { name: 'Guest Contributor', href: '/authors/guest-contributor' },
    ],
  },
}

/** Listicle pages: same opener, no share bar. */
export const Listicle: Story = {
  args: {
    variant: 'listicle',
    title: '10 Coastal Towns Worth the Detour',
    eyebrow: 'Beach',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boat crossing the estuary',
    imageCaption: '',
    imageCredits: '',
  },
}

/** Offer detail pages: location eyebrow over an image gallery. */
export const Offer: Story = {
  args: {
    variant: 'offer',
    title: 'Clifftop Villa Escape',
    eyebrow: 'Manabí, Ecuador',
    description: '',
    authors: [],
    date: '',
    images: [
      {
        url: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
        alt: 'Market fruit',
      },
      {
        url: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
        alt: 'Quito rooftops at dusk',
      },
    ],
  },
}
