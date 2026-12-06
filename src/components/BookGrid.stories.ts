import type { Meta, StoryObj } from '@storybook/vue3-vite'
import type { BookItem } from './Book.vue'
import BookGrid from './BookGrid.vue'
import { PHOTOS } from './stories/photos'

// Real travel guide card images from Contentful.
const CDN = `${PHOTOS}/cityhubpage_images`

const guide = (title: string, slug: string, image: string): BookItem => ({
  title,
  href: `/travel-guides/${slug}`,
  image: `${CDN}/${image}`,
  eyebrow: 'Travel Guide',
})

const guides: BookItem[] = [
  guide('London', 'london', 'guidehubpage_london.jpg'),
  guide('Paris', 'paris', 'guidehubpage_paris.jpg'),
  guide('Amsterdam', 'amsterdam', 'guidehubpage_amsterdam.jpg'),
  guide('Milan', 'milan', 'guidehubpage_milan.jpg'),
  guide('Santorini', 'santorini', 'guidehubpage_santorini.jpg'),
  guide('Oslo', 'oslo', 'guidehubpage_oslo.jpg'),
]

const meta: Meta<typeof BookGrid> = {
  title: 'Layout/BookGrid',
  component: BookGrid,
  parameters: { layout: 'padded' },
  args: {
    items: guides,
    layout: 'grid',
    columns: 6,
    variant: 'stripe',
    color: 'ink',
  },
  argTypes: {
    items: {
      control: 'object',
      description: 'Book props `{ title, href, image, imageAlt, eyebrow }[]`.',
    },
    layout: {
      control: 'inline-radio',
      options: ['grid', 'shelf'],
      description:
        '`grid` fills columns (used on the site) · `shelf` books on a ledge, scrolling sideways (concept).',
    },
    columns: {
      control: { type: 'range', min: 3, max: 6 },
      description: 'Desktop columns for `grid` (2 on phones, 3 on tablets).',
    },
    size: {
      control: 'inline-radio',
      options: [undefined, 'sm', 'md', 'lg'],
      description:
        'Keep books at a named size from 768px instead of filling the columns.',
    },
    variant: {
      control: 'inline-radio',
      options: ['stripe', 'simple', 'cover'],
    },
    color: {
      control: 'text',
      description: 'Palette tone (`ink`, `cream`, `white`) or any CSS colour.',
    },
    headingLevel: { control: 'inline-radio', options: ['h2', 'h3', 'h4'] },
    shelfBookWidth: {
      control: 'number',
      description: 'Book width on the shelf.',
    },
  },
}

export default meta
type Story = StoryObj<typeof BookGrid>

/** Six travel guides, as on a hotel page. Resize to see 3 and 2 columns. */
export const Grid: Story = {}

/** Fewer books: the grid keeps the same book size. */
export const FewBooks: Story = { args: { items: guides.slice(0, 3) } }

/** Four columns, for wider books. */
export const FourColumns: Story = {
  args: { columns: 4, items: guides.slice(0, 4) },
}

/** Three columns of medium books, as on hotel pages. */
export const ThreeColumnsMedium: Story = { args: { columns: 3, size: 'md' } }

/** Cream covers. */
export const Cream: Story = { args: { color: 'cream' } }

/**
 * Concept: the books standing on a shelf, scrolling sideways when they don't
 * fit. Not used on the site yet.
 */
export const Shelf: Story = { args: { layout: 'shelf' } }
