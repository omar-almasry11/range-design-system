import type { Meta, StoryObj } from '@storybook/vue3-vite'
import StoryListing from './StoryListing.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`
const photos = ['cityscape', 'manonboat', 'fruit', 'ladystanding']
const story = (n: number) => ({
  title: `Story ${n}: a long weekend in the highlands`,
  href: '#',
  image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-${photos[n % photos.length]}.jpg`,
  imageAlt: '',
  tags: [{ label: 'Adventure', href: '#' }],
  authors: ['Range Editors'],
})
const all = Array.from({ length: 18 }, (_, i) => story(i + 1))

const meta = {
  title: 'Features/Stories/StoryListing',
  component: StoryListing,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The /stories listing: the filter bar (drives the URL), portrait story cards, an optional ad after the first six, and Show More, which calls `loadMore(offset)` and appends what it returns. The page supplies `loadMore`, so the component never knows where stories come from.',
      },
    },
  },
  args: {
    items: all.slice(0, 12),
    total: all.length,
    loadMore: (offset: number) =>
      new Promise((resolve) =>
        setTimeout(
          () => resolve({ items: all.slice(offset, offset + 6) }),
          500,
        ),
      ),
    filters: [
      {
        key: 'travelTypes',
        placeholder: 'Travel Type',
        icon: 'hotel-star-rating',
      },
      {
        key: 'destinations',
        placeholder: 'Destination',
        icon: 'location-illustration',
      },
    ],
    filterData: {
      travelTypes: [
        { value: 'adventure', title: 'Adventure', selected: false },
      ],
      destinations: [{ value: 'ecuador', title: 'Ecuador', selected: false }],
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:32px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof StoryListing>

export default meta
type Story = StoryObj<typeof meta>

/** Twelve of eighteen stories; Show More loads the rest. */
export const Default: Story = {}
