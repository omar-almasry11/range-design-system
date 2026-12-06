import type { Meta, StoryObj } from '@storybook/vue3-vite'
import RecommendationsAccordion from './RecommendationsAccordion.vue'
import type { RecommendationGroup } from './RecommendationsAccordion.vue'

const guideGroups: RecommendationGroup[] = [
  {
    title: 'Best Restaurants',
    icon: 'culinary-illustration',
    entries: [
      {
        id: 'harbour-kitchen',
        title: 'The Harbour Kitchen',
        description:
          '<p>A waterfront dining room serving the morning catch with produce from the hills above town. Book a table on the terrace for sunset.</p>',
        tags: [
          { icon: 'moderately-expensive', label: 'Moderately expensive' },
          { icon: 'casual', label: 'Casual' },
          { icon: 'vegetarian-friendly', label: 'Vegetarian friendly' },
          { icon: 'family', label: 'Family' },
          { icon: 'accessibility', label: 'Accessibility' },
        ],
      },
      {
        id: 'old-market',
        title: 'Old Market Supper Club',
        description:
          '<p>An intimate tasting menu set in a restored market hall, with a wine list that leans on small local producers.</p>',
        tags: [
          { icon: 'fine-dining', label: 'Fine dining' },
          { icon: 'accessibility', label: 'Accessibility' },
        ],
      },
    ],
    note: 'Reservations open thirty days ahead and fill quickly in high season.',
  },
  {
    title: 'Best Hotels',
    icon: 'hotels-illustration',
    entries: [
      {
        id: 'cliffside-retreat',
        title: 'Cliffside Retreat',
        ensembleExclusive: true,
        description:
          '<p>Forty suites carved into the hillside, each with a private plunge pool and views across the bay.</p>',
        tags: [
          { icon: 'hotel-star-rating', label: 'Five star' },
          { icon: 'ensemble-exclusive', label: 'Ensemble exclusive' },
          { icon: 'wellness', label: 'Wellness' },
        ],
      },
    ],
  },
  {
    title: 'Best Experiences',
    icon: 'experiences-illustration',
    entries: [
      {
        id: 'old-town-walk',
        title: 'Old Town at Dawn',
        description:
          '<p>A private walking tour through the old quarter before the day-trippers arrive, ending with coffee in a hidden courtyard.</p>',
        tags: [
          { icon: 'culture', label: 'Culture' },
          { icon: 'history', label: 'History' },
        ],
      },
    ],
  },
]

// Hotel, ship and cruise line pages: one entry per panel, icon-only chips.
const highlightGroups: RecommendationGroup[] = [
  {
    title: 'Dining',
    icon: 'culinary-illustration',
    entries: [
      {
        title: 'Six restaurants, one open kitchen',
        description:
          '<p>From a chef’s table to a casual poolside grill, every venue is included in the fare.</p>',
        tags: [{ icon: 'fine-dining' }, { icon: 'casual' }],
      },
    ],
  },
  {
    title: 'Spa',
    icon: 'spa-illustration',
    entries: [
      {
        title: 'A spa at sea',
        ensembleExclusive: true,
        description:
          '<p>Thermal suites, a salt room and treatments inspired by the ports of call.</p>',
      },
    ],
  },
  {
    title: 'Accommodations',
    icon: 'accommodation-illustration',
    entries: [
      {
        title: 'Every suite with a veranda',
        description:
          '<p>Suites range from 300 to 1,200 square feet, all with butler service.</p>',
      },
    ],
  },
]

const meta = {
  title: 'Container/RecommendationsAccordion',
  component: RecommendationsAccordion,
  tags: ['autodocs'],
  args: {
    groups: guideGroups,
    title: '',
    titleLevel: 'h2',
    headingLevel: 'h2',
    entryHeadingLevel: 'h3',
  },
  argTypes: {
    groups: {
      control: false,
      description:
        'One panel per group: `{ title, icon, entries, note? }`. Each entry is `{ id?, title, description?, ensembleExclusive?, tags? }`; a tag is `{ icon, label? }`.',
    },
    title: {
      control: 'text',
      description:
        'Optional section heading above the accordion, e.g. "Highlights".',
    },
    titleLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Level of the section heading.',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Level of each panel heading. Use h3 under a section title.',
    },
    entryHeadingLevel: {
      control: 'inline-radio',
      options: ['h3', 'h4'],
      description: 'Level of each entry title inside a panel.',
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof RecommendationsAccordion>

export default meta
type Story = StoryObj<typeof meta>

/** Travel guide "best five" panels: labelled chips and a closing note. */
export const TravelGuide: Story = {}

/** Hotel, ship and cruise line "Highlights": titled section, h3 panels. */
export const Highlights: Story = {
  args: {
    groups: highlightGroups,
    title: 'Highlights',
    headingLevel: 'h3',
    entryHeadingLevel: 'h4',
  },
}
