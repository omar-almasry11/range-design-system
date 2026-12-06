import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ImageCardGrid from './ImageCardGrid.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const photos = [
  'ecuador-yolandadscobarjimenez-cityscape.jpg',
  'ecuador-yolandadscobarjimenez-manonboat.jpg',
  'ecuador-yolandadscobarjimenez-fruit.jpg',
  'ecuador-yolandadscobarjimenez-ladystanding.jpg',
]

const cards = [
  'Ecuador',
  'Galápagos Islands',
  'Peru',
  'Chile',
  'Argentina',
  'Colombia',
  'Bolivia',
].map((title, i) => ({
  title,
  href: `/travel-guides/${title.toLowerCase().replace(/\s+/g, '-')}`,
  image: `${IMAGE_BASE}/${photos[i % photos.length]}`,
  imageAlt: title,
}))

const meta = {
  title: 'Layout/ImageCardGrid',
  component: ImageCardGrid,
  tags: ['autodocs'],
  args: {
    items: cards.slice(0, 6),
    variant: 'portrait',
    layout: 'fluid',
    headingLevel: 'h3',
    stackOnMobile: false,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['portrait', 'landscape'] },
    layout: { control: 'inline-radio', options: ['fluid', 'columns'] },
    headingLevel: { control: 'inline-radio', options: ['h2', 'h3', 'h4'] },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1300px; margin:0 auto; padding:48px 16px" class="flex flex-col items-center"><story /></div>',
    }),
  ],
} satisfies Meta<typeof ImageCardGrid>

export default meta
type Story = StoryObj<typeof meta>

/** Homepage travel guides: fluid portrait cards. */
export const Default: Story = {}

/**
 * Travel guides hub: fixed columns keep a short last row aligned, which is
 * what a searchable list needs. Seven cards to show the orphan row.
 */
export const Columns: Story = {
  args: { items: cards, layout: 'columns', headingLevel: 'h2' },
}

/** Advice and story themes: landscape cards, two per row on desktop. */
export const Landscape: Story = {
  args: { items: cards.slice(0, 4), variant: 'landscape' },
}

/**
 * Magazines past issues: landscape, stacked to one column below 1024px.
 * Check this one at mobile width — stacked cards used to collapse to 0 height.
 */
export const StackedOnMobile: Story = {
  args: { items: cards.slice(0, 2), variant: 'landscape', stackOnMobile: true },
}
