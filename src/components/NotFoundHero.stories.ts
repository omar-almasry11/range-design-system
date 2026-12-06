import type { Meta, StoryObj } from '@storybook/vue3-vite'
import NotFoundHero from './NotFoundHero.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Features/Errors/NotFoundHero',
  component: NotFoundHero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The 404 page (`not-found-content`): kicker, title, a line of help and a way back, with suggestions beside a large image picked at random from them.',
      },
    },
  },
  args: {
    subtitle:
      'The page may have moved. Here are a few places to start instead.',
    cards: ['cityscape', 'manonboat', 'fruit'].map((photo, i) => ({
      name: ['Quito', 'The coast', 'Markets'][i],
      url: '#',
      image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-${photo}.jpg`,
    })),
  },
} satisfies Meta<typeof NotFoundHero>

export default meta
type Story = StoryObj<typeof meta>

/** With three suggestions. */
export const Default: Story = {}

/** No suggestions: the fallback image. */
export const WithoutSuggestions: Story = { args: { cards: [] } }
