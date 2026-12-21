import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Book from './Book.vue'
import type { BookItem } from './Book.vue'
import { PHOTOS } from './stories/photos'

// Real travel guide and magazine card images from Contentful.
const CDN = PHOTOS

const guides: BookItem[] = [
  {
    title: 'London',
    href: '/travel-guides/london',
    image: `${CDN}/cityhubpage_images/guidehubpage_london.jpg`,
    eyebrow: 'Travel Guide',
  },
  {
    title: 'Marrakech',
    href: '/travel-guides/marrakech',
    image: `${CDN}/cityhubpage_images/guidehubpage_marrakesh.jpg`,
    eyebrow: 'Travel Guide',
  },
  {
    title: 'Istanbul',
    href: '/travel-guides/istanbul',
    image: `${CDN}/cityhubpage_images/guidehubpage_istanbul.jpg`,
    eyebrow: 'Travel Guide',
  },
  {
    title: 'New York City',
    href: '/travel-guides/new-york-city',
    image: `${CDN}/newyorkcity_images/new_york_city_hub_page.jpg`,
    eyebrow: 'Travel Guide',
  },
]

const issues: BookItem[] = [
  {
    title: 'The Europe Issue',
    href: '/magazines/range-best-the-europe-issue-2025',
    image: `${CDN}/magazines/RB-Europe-2025-cover-final.jpg`,
    imageAlt: 'Cover of Range Best: The Europe Issue 2025',
    eyebrow: 'Range Best · 2025',
  },
  {
    title: 'The 2024 Europe Issue',
    href: '/magazines/range-best-the-europe-issue-2024',
    image: `${CDN}/magazines/RB-Europe-2024-cover-final.jpg`,
    imageAlt: 'Cover of Range Best: The Europe Issue 2024',
    eyebrow: 'Range Best · 2024',
  },
]

const meta: Meta<typeof Book> = {
  title: 'Content/Book',
  component: Book,
  parameters: { layout: 'centered' },
  args: { ...guides[0], variant: 'stripe', color: 'ink', size: 'md' },
  argTypes: {
    title: { control: 'text', description: 'Cover title (HTML).' },
    href: {
      control: 'text',
      description: 'Links the whole book. Empty renders a plain block.',
    },
    image: {
      control: 'text',
      description: 'Cloudinary or Contentful image URL.',
    },
    imageAlt: {
      control: 'text',
      description:
        'Alt text. Leave empty when the title already says it (stripe).',
    },
    eyebrow: {
      control: 'text',
      description: 'Small caps line above the title (HTML).',
    },
    variant: {
      control: 'inline-radio',
      options: ['stripe', 'simple', 'cover', 'overlay'],
      description:
        '`stripe` photo band + title · `simple` title only · `cover` image is the whole cover, title below · `overlay` image is the whole cover, title over it. Without an image, all but simple fall back to simple.',
    },
    color: {
      control: 'text',
      description: 'Palette tone (`ink`, `cream`, `white`) or any CSS colour.',
    },
    textColor: {
      control: 'color',
      description: 'Overrides the tone’s title colour.',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Named width: sm 150px, md 196px, lg 300px.',
    },
    width: {
      control: 'text',
      description:
        'Px number or any CSS length (e.g. 100%). Height follows at 2:3.',
    },
    textured: {
      control: 'boolean',
      description: 'Paper grain over the cover.',
    },
    tilt: {
      control: 'boolean',
      description:
        'Linked books turn in 3D on hover and focus. Off keeps them flat.',
    },
    headingLevel: { control: 'inline-radio', options: ['h2', 'h3', 'h4'] },
  },
}

export default meta
type Story = StoryObj<typeof Book>

const row = (gap = 40) =>
  `display:flex;flex-wrap:wrap;gap:${gap}px;align-items:flex-start;padding:24px;`

/** A travel guide: photo band, eyebrow and title. Hover to tilt. */
export const Default: Story = {}

/** The four variants side by side. */
export const Variants: Story = {
  render: () => ({
    components: { Book },
    setup: () => ({ guide: guides[1], issue: issues[0] }),
    template: `
      <div style="${row()}">
        <Book v-bind="guide" variant="stripe" />
        <Book v-bind="guide" variant="simple" />
        <Book v-bind="issue" variant="cover" />
        <Book v-bind="guide" variant="overlay" />
      </div>`,
  }),
}

/**
 * Three cover styles in one row, for showing the range at a glance: a guide
 * with a photo band, a magazine issue whose image is the whole cover, and the
 * featured guide with its title over the photo.
 */
export const CoverStyles: Story = {
  // Left-aligned with a small inset, so the row lines up with text beside it
  // when the story is embedded; the inset leaves room for the books' shadow.
  parameters: { layout: 'fullscreen' },
  render: () => ({
    components: { Book },
    setup: () => ({ guide: guides[1], issue: issues[0], featured: guides[0] }),
    template: `
      <div style="${row(32)}padding:24px 8px;">
        <Book v-bind="guide" variant="stripe" />
        <Book v-bind="issue" variant="cover" />
        <Book v-bind="featured" variant="overlay" />
      </div>`,
  }),
}

/** Photo as the whole cover, eyebrow and title over it — the featured travel guide book. */
export const Overlay: Story = {
  args: { ...guides[0], variant: 'overlay', size: 'lg' },
}

/** Still a link, but stays flat on hover. */
export const NoTilt: Story = {
  args: { tilt: false },
}

/** Palette tones, plus a custom colour pair. */
export const Colors: Story = {
  render: () => ({
    components: { Book },
    setup: () => ({ guide: guides[2] }),
    template: `
      <div style="${row()}">
        <Book v-bind="guide" color="ink" />
        <Book v-bind="guide" color="cream" />
        <Book v-bind="guide" color="white" />
        <Book v-bind="guide" variant="simple" color="#1f3a34" text-color="#f9f5ef" />
      </div>`,
  }),
}

/** The named sizes: `lg` 300px, `md` 196px (default), `sm` 150px. */
export const Sizes: Story = {
  render: () => ({
    components: { Book },
    setup: () => ({ guide: guides[0] }),
    template: `
      <div style="${row()}align-items:flex-end;">
        <Book v-bind="guide" size="lg" />
        <Book v-bind="guide" size="md" />
        <Book v-bind="guide" size="sm" />
      </div>`,
  }),
}

/** Paper grain — best kept for a single, hero-sized book. */
export const Textured: Story = {
  render: () => ({
    components: { Book },
    setup: () => ({ guide: guides[3] }),
    template: `
      <div style="${row()}">
        <Book v-bind="guide" variant="simple" color="cream" textured :width="260" />
        <Book v-bind="guide" textured :width="260" />
      </div>`,
  }),
}

/** A row of travel guides, as on a hotel page. */
export const TravelGuideShelf: Story = {
  parameters: { layout: 'padded' },
  render: () => ({
    components: { Book },
    setup: () => ({ guides }),
    template: `
      <div style="${row(32)}">
        <Book v-for="guide in guides" :key="guide.href" v-bind="guide" />
      </div>`,
  }),
}

/** Past magazine issues: the cover image is the whole cover. */
export const MagazineIssues: Story = {
  parameters: { layout: 'padded' },
  render: () => ({
    components: { Book },
    setup: () => ({ issues }),
    template: `
      <div style="${row(32)}">
        <Book v-for="issue in issues" :key="issue.href" v-bind="issue" variant="cover" :width="220" />
      </div>`,
  }),
}

/** No image: stripe falls back to the title-only cover. */
export const NoImage: Story = {
  args: { title: 'Lisbon', image: '', href: '/travel-guides/lisbon' },
}
