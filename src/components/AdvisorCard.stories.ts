import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AdvisorCard from './AdvisorCard.vue'
import { PHOTOS } from './stories/photos'

const PORTRAIT = `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-ladystanding.jpg`

const meta = {
  title: 'Features/Advisors/AdvisorCard',
  component: AdvisorCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An advisor in the advisors directory: a greyscale portrait over a white card with the agency, the name, up to four specialization icons and four destination pills (+N more). The whole card links to the profile.',
      },
    },
  },
  args: {
    id: '1',
    name: 'Jacqueline Walsh',
    href: '#',
    image: PORTRAIT,
    agency: 'Destinations Travel and Cruise Centre',
    icons: [
      'cruise-illustration-sm',
      'adventuresm',
      'beach-illustration-sm',
      'groupssm',
    ],
    destinations: ['Worldwide'],
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:360px;padding:120px 16px 32px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AdvisorCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** More than four destinations: the rest are counted. */
export const ManyDestinations: Story = {
  args: {
    destinations: ['Italy', 'France', 'Greece', 'Portugal'],
    moreDestinations: 3,
  },
}

/** No portrait or specializations on file. */
export const Minimal: Story = {
  args: { image: '', icons: [], destinations: [] },
}
