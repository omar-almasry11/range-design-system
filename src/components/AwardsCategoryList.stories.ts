import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AwardsCategoryList from './AwardsCategoryList.vue'
import { PHOTOS } from './stories/photos'

const eyebrow = 'Range Best Awards 2027'

const meta = {
  title: 'Features/Awards/AwardsCategoryList',
  component: AwardsCategoryList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The awards pillars as dark AwardsCategoryCard cards, the first one open on its list of award categories. Place it in an inset Section with the heading.',
      },
    },
  },
  args: {
    categories: [
      {
        id: 'cruise',
        name: 'Cruise',
        eyebrow,
        icon: `${PHOTOS}/awards/icon-cruise.svg`,
        descriptionHtml:
          '<p>Saluting the cruise lines, itineraries and destinations that are making waves.</p>',
        items: [
          'Best Cruise Line for First-time Cruisers',
          'Best Cruise Line for Foodies',
          'Best Bucket-list Cruise',
          'Best Cruise Destination',
        ],
      },
      {
        id: 'stay',
        name: 'Stay',
        eyebrow,
        icon: `${PHOTOS}/awards/icon-stays.svg`,
        descriptionHtml:
          '<p>Recognizing everything that takes a stay beyond: service, design, location and more.</p>',
        items: [
          'Best Hotel with a View',
          'Best Hotel Service',
          'Best All-inclusive Resort',
        ],
      },
      {
        id: 'land',
        name: 'Land',
        eyebrow,
        icon: `${PHOTOS}/awards/icon-land.svg`,
        descriptionHtml:
          '<p>Celebrating the destinations, tours and experiences that stand out.</p>',
        items: ['Best Tour for Solo Travelers', 'Best Rail Journey'],
      },
    ],
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1128px;padding:32px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AwardsCategoryList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
