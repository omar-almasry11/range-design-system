import type { Meta, StoryObj } from '@storybook/vue3-vite'
import IconFactGrid from './IconFactGrid.vue'
import type { IconFactItem } from './IconFactGrid.vue'

const guideFacts: IconFactItem[] = [
  { icon: 'currency-illustration', label: 'Currency', value: 'US dollar' },
  { icon: 'language-illustration', label: 'Language', value: 'Spanish' },
  {
    icon: 'airports-illustration',
    label: 'Nearby Airport(s)',
    value: 'Mariscal Sucre International Airport',
  },
  {
    icon: 'power-source-illustration',
    label: 'Power Outlets',
    value: 'Types A and B, 120V',
  },
  {
    icon: 'weather-illustration',
    label: 'Weather',
    value: 'Spring-like all year in the highlands, warmer on the coast',
  },
  {
    icon: 'tipping-illustration',
    label: 'Tipping',
    value: '10% is customary in restaurants',
  },
]

const shipFacts: IconFactItem[] = [
  { icon: 'new-illustration', label: 'Launched', value: '2023' },
  { icon: 'route-illustration', label: 'Voyages', value: 'Mediterranean' },
  { icon: 'lugagge-illustration', label: 'Guests', value: '596' },
  { icon: 'ratio-illustration', label: 'Crew-To-Guest Ratio', value: '1:1.5' },
  { icon: 'anchor-illustration', label: 'Cruise Type', value: 'Ocean' },
  { icon: 'captain-illustration', label: 'Cruise Style', value: 'Luxury' },
]

const cruiseLineFacts: IconFactItem[] = [
  { icon: 'rudder-illustration', label: 'Fleet', value: '7 ships' },
  {
    icon: 'smallest-ship-illustration',
    label: 'Smallest Ship',
    value: 'Coastal Explorer<br/>100 guests',
  },
  {
    icon: 'largest-ship-illustration',
    label: 'Largest Ship',
    value: 'Ocean Voyager<br/>930 guests',
  },
  {
    icon: 'newest-ship-illustration',
    label: 'Newest Ship',
    value: 'Harbour Star<br/>596 guests',
  },
  { icon: 'anchor-illustration', label: 'Cruise Type', value: 'Ocean' },
]

const offerFacts: IconFactItem[] = [
  { icon: 'route-illustration', label: 'Route', value: 'Lisbon to Barcelona' },
  {
    icon: 'departure-illustration',
    label: 'Departure',
    value: 'May 4, 2027',
  },
  { icon: 'duration-illustration', label: 'Duration', value: '10 nights' },
  {
    icon: 'cruise-illustration',
    label: 'Ship',
    value: 'Harbour Star',
    href: '/ship/harbour-star',
    italic: true,
  },
]

const meta = {
  title: 'Content/IconFactGrid',
  component: IconFactGrid,
  tags: ['autodocs'],
  args: {
    items: guideFacts,
    variant: 'wrap',
    title: 'FAST FACTS',
    headingLevel: 'h2',
    singleRowWhenFits: false,
  },
  argTypes: {
    items: {
      control: false,
      description:
        '`{ icon, label, value?, href?, italic? }`. `label` and `value` are rendered as HTML; `href` links the icon and the value.',
    },
    variant: {
      control: 'inline-radio',
      options: ['wrap', 'fluid', 'fixed', 'offer'],
      description:
        'wrap — travel guide fast facts (3 a row from 1024px). fluid — ship profile (2, then 3 columns). fixed — cruise line (172px tracks, 2/3/5). offer — offer detail facts (heading-scale labels, 1 then 2 columns).',
    },
    title: {
      control: 'text',
      description: 'Optional eyebrow heading, rendered as given.',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Level of the eyebrow heading.',
    },
    singleRowWhenFits: {
      control: 'boolean',
      description:
        '`offer` only: puts every fact on one row whenever they fit unwrapped.',
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof IconFactGrid>

export default meta
type Story = StoryObj<typeof meta>

/** Travel guide fast facts. */
export const Wrap: Story = {}

/** Ship profile "at a glance". */
export const Fluid: Story = {
  args: { items: shipFacts, variant: 'fluid', title: 'AT A GLANCE' },
}

/** Cruise line "at a glance": fixed 172px tracks. */
export const Fixed: Story = {
  args: { items: cruiseLineFacts, variant: 'fixed', title: 'AT A GLANCE' },
}

/** Offer detail cruise facts: one row when the four facts fit. */
export const Offer: Story = {
  args: {
    items: offerFacts,
    variant: 'offer',
    title: '',
    singleRowWhenFits: true,
  },
  decorators: [
    () => ({
      template: '<div style="max-width:1128px;margin:0 auto"><story /></div>',
    }),
  ],
}
