import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FigureBlock from './FigureBlock.vue'
import { PHOTOS } from './stories/photos'

const IMAGE = `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-cityscape.jpg`

const meta = {
  title: 'Media/FigureBlock',
  component: FigureBlock,
  tags: ['autodocs'],
  args: {
    image: IMAGE,
    alt: 'Quito rooftops at dusk',
    caption: 'The colonial centre of Quito at dusk.',
    credits: 'Yolanda Escobar Jimenez',
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1066px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof FigureBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Caption and credit are both optional — the figcaption drops out entirely. */
export const ImageOnly: Story = {
  args: { caption: '', credits: '' },
}

/** Credit without a caption. */
export const CreditOnly: Story = {
  args: { caption: '' },
}
