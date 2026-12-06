import type { Meta, StoryObj } from '@storybook/vue3-vite'
import RuledPromoList from './RuledPromoList.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Navigation/RuledPromoList',
  component: RuledPromoList,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Optional heading' },
    ctaText: {
      control: 'text',
      description: '"View …" text for every row; empty for the large arrow',
    },
    headingLevel: { control: 'inline-radio', options: ['h2', 'h3'] },
  },
  args: {
    title: 'Princess Cruises ships',
    ctaText: 'View ship',
    headingLevel: 'h2',
    items: [
      {
        eyebrow: 'Princess Cruises',
        title: 'Star Princess',
        href: '/ship/star-princess',
        image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
        imageAlt: 'Star Princess',
      },
      {
        eyebrow: 'Princess Cruises',
        title: 'Sun Princess',
        href: '/ship/sun-princess',
        image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
        imageAlt: 'Sun Princess',
      },
    ],
  },
} satisfies Meta<typeof RuledPromoList>

export default meta
type Story = StoryObj<typeof meta>

/** The cruise line page's ships: one rule between rows, "View ship →" on each. */
export const Ships: Story = {}

/** The same rows with the large arrow and no heading. */
export const ArrowsWithoutHeading: Story = {
  args: { title: '', ctaText: '' },
}
