import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { onMounted, onUnmounted, reactive } from 'vue'
import DirectoryFilters from './DirectoryFilters.vue'
import type { FilterDimension, FilterItem } from './DirectoryFilters.vue'
import { uiStore } from '../internal/stores/UIstore'

/** Sync Pinia mobile breakpoint so FilterMultipleSelector matches production on narrow canvases. */
function withMobileBreakpoint(width = 390) {
  return () => ({
    setup() {
      const store = uiStore()
      let previousMobile = false
      let previousSize: { width: number; height: number } | undefined

      onMounted(() => {
        previousMobile = store.isMobileBreakPoint
        previousSize = store.windowSize
        store.setIsMobileBreakPoint(true)
        store.setWindowSize({ width, height: 844 })
      })

      onUnmounted(() => {
        store.setIsMobileBreakPoint(previousMobile)
        store.setWindowSize(
          previousSize ?? {
            width: window.innerWidth,
            height: window.innerHeight,
          },
        )
      })
    },
    template: `<div class="w-full max-w-[${width}px] p-4"><story /></div>`,
  })
}

// ─── Reusable mock data ────────────────────────────────────────────────────────

const twoFilterDimensions: FilterDimension[] = [
  { key: 'travelTypes', placeholder: 'Travel Type', icon: 'luggage' },
  { key: 'destinations', placeholder: 'Destination', icon: 'mapPin' },
]

const twoFilterData: Record<string, FilterItem[]> = {
  travelTypes: [
    { value: 'adventure', title: 'Adventure', selected: false },
    { value: 'beach', title: 'Beach & Sun', selected: false },
    { value: 'cultural', title: 'Cultural', selected: false },
    { value: 'culinary', title: 'Culinary', selected: false },
    { value: 'family', title: 'Family', selected: false },
    { value: 'honeymoon', title: 'Honeymoon', selected: false },
    { value: 'luxury', title: 'Luxury', selected: false },
    { value: 'wellness', title: 'Wellness', selected: false },
  ],
  destinations: [
    { value: 'africa', title: 'Africa', selected: false },
    { value: 'asia', title: 'Asia', selected: false },
    { value: 'caribbean', title: 'Caribbean', selected: false },
    { value: 'europe', title: 'Europe', selected: false },
    { value: 'latin-america', title: 'Latin America', selected: false },
    { value: 'middle-east', title: 'Middle East', selected: false },
    { value: 'north-america', title: 'North America', selected: false },
    { value: 'oceania', title: 'Oceania & South Pacific', selected: false },
  ],
}

const threeFilterDimensions: FilterDimension[] = [
  { key: 'countries', placeholder: 'Country', icon: 'country-flag' },
  { key: 'cities', placeholder: 'City', icon: 'city-buildings' },
  { key: 'styles', placeholder: 'Hotel Style', icon: 'hotels-sm' },
]

const threeFilterData: Record<string, FilterItem[]> = {
  countries: [
    { value: 'argentina', title: 'Argentina', selected: false },
    { value: 'france', title: 'France', selected: false },
    { value: 'italy', title: 'Italy', selected: false },
    { value: 'japan', title: 'Japan', selected: false },
    { value: 'maldives', title: 'Maldives', selected: false },
    { value: 'peru', title: 'Peru', selected: false },
    { value: 'south-africa', title: 'South Africa', selected: false },
    { value: 'spain', title: 'Spain', selected: false },
    { value: 'thailand', title: 'Thailand', selected: false },
    { value: 'united-states', title: 'United States', selected: false },
  ],
  cities: [
    { value: 'barcelona', title: 'Barcelona', selected: false },
    { value: 'buenos-aires', title: 'Buenos Aires', selected: false },
    { value: 'florence', title: 'Florence', selected: false },
    { value: 'kyoto', title: 'Kyoto', selected: false },
    { value: 'new-york', title: 'New York', selected: false },
    { value: 'paris', title: 'Paris', selected: false },
    { value: 'rome', title: 'Rome', selected: false },
    { value: 'tokyo', title: 'Tokyo', selected: false },
  ],
  styles: [
    { value: 'boutique', title: 'Boutique', selected: false },
    { value: 'eco-lodge', title: 'Eco Lodge', selected: false },
    { value: 'heritage', title: 'Heritage', selected: false },
    { value: 'luxury-resort', title: 'Luxury Resort', selected: false },
    { value: 'overwater-villa', title: 'Overwater Villa', selected: false },
    { value: 'safari-lodge', title: 'Safari Lodge', selected: false },
    { value: 'ski-chalet', title: 'Ski Chalet', selected: false },
    { value: 'urban', title: 'Urban', selected: false },
  ],
}

const fourFilterDimensions: FilterDimension[] = [
  {
    key: 'cruise-lines',
    placeholder: 'Cruise Line',
    icon: 'ship-illustration-sm',
  },
  { key: 'ships', placeholder: 'Ship Name', icon: 'fleet-illustration-sm' },
  {
    key: 'cruise-types',
    placeholder: 'Cruise Type',
    icon: 'anchor-illustration-sm',
  },
  {
    key: 'cruise-styles',
    placeholder: 'Cruise Style',
    icon: 'captain-illustration-sm',
  },
]

const fourFilterData: Record<string, FilterItem[]> = {
  'cruise-lines': [
    { value: 'celebrity', title: 'Celebrity Cruises', selected: false },
    { value: 'cunard', title: 'Cunard', selected: false },
    { value: 'norwegian', title: 'Norwegian Cruise Line', selected: false },
    { value: 'oceania', title: 'Oceania Cruises', selected: false },
    { value: 'regent', title: 'Regent Seven Seas', selected: false },
    { value: 'royal-caribbean', title: 'Royal Caribbean', selected: false },
    { value: 'seabourn', title: 'Seabourn', selected: false },
    { value: 'silversea', title: 'Silversea', selected: false },
  ],
  ships: [
    {
      value: 'allure-of-the-seas',
      title: 'Allure of the Seas',
      selected: false,
    },
    { value: 'marina', title: 'Marina', selected: false },
    { value: 'queen-mary-2', title: 'Queen Mary 2', selected: false },
    { value: 'seabourn-encore', title: 'Seabourn Encore', selected: false },
    { value: 'silver-muse', title: 'Silver Muse', selected: false },
    { value: 'silver-nova', title: 'Silver Nova', selected: false },
    {
      value: 'seven-seas-explorer',
      title: 'Seven Seas Explorer',
      selected: false,
    },
  ],
  'cruise-types': [
    { value: 'expedition', title: 'Expedition', selected: false },
    { value: 'ocean', title: 'Ocean', selected: false },
    { value: 'river', title: 'River', selected: false },
    { value: 'sailing', title: 'Sailing', selected: false },
    { value: 'world', title: 'World Voyage', selected: false },
  ],
  'cruise-styles': [
    { value: 'adults-only', title: 'Adults Only', selected: false },
    { value: 'family-friendly', title: 'Family Friendly', selected: false },
    { value: 'luxury', title: 'Luxury', selected: false },
    { value: 'ultra-luxury', title: 'Ultra Luxury', selected: false },
  ],
}

// ─── Meta ──────────────────────────────────────────────────────────────────────

const meta = {
  title: 'Forms/DirectoryFilters',
  component: DirectoryFilters,
  tags: ['autodocs'],
  render: (args) => ({
    components: { DirectoryFilters },
    setup() {
      return { args: reactive(args) }
    },
    template:
      '<div class="p-8"><DirectoryFilters :filters="args.filters" :filterData="args.filterData" /></div>',
  }),
  argTypes: {
    filters: {
      control: false,
      description:
        'Array of filter dimension configs. Each entry defines the URL query param key, dropdown placeholder label, and icon name. This is the only prop that varies between directories.',
    },
    filterData: {
      control: false,
      description:
        'Pre-normalised filter items keyed by FilterDimension.key. Populated by the caller in onMounted after mapping CMS data to FilterItem[]. DirectoryFilters watches this and self-initialises when it arrives.',
    },
  },
  args: {
    filters: twoFilterDimensions,
    filterData: twoFilterData,
  },
} as Meta<typeof DirectoryFilters>

export default meta
type Story = StoryObj<typeof meta>

// ─── Stories ───────────────────────────────────────────────────────────────────

/** Stories / Advisor-style: two filter dimensions (Travel Type + Destination) */
export const TwoFilters: Story = {
  name: '2 Filters',
  args: {
    filters: twoFilterDimensions,
    filterData: twoFilterData,
  },
}

/** Hotel Directory-style: three filter dimensions (Country + City + Hotel Style) */
export const ThreeFilters: Story = {
  name: '3 Filters',
  args: {
    filters: threeFilterDimensions,
    filterData: threeFilterData,
  },
}

/** Ship Profile Directory-style: four filter dimensions — wide canvas */
export const FourFilters: Story = {
  name: '4 Filters',
  args: {
    filters: fourFilterDimensions,
    filterData: fourFilterData,
  },
}

/** Four filters constrained to 820px — last filter wraps to second row */
export const FourFiltersNarrow: Story = {
  name: '4 Filters — Narrow (wraps)',
  args: {
    filters: fourFilterDimensions,
    filterData: fourFilterData,
  },
  decorators: [
    () => ({
      template: '<div class="w-full max-w-[820px] p-4"><story /></div>',
    }),
  ],
}

/** Mobile-width canvas — each trigger opens its own full-screen panel */
export const MobileViewport: Story = {
  name: 'Mobile viewport',
  args: {
    filters: threeFilterDimensions,
    filterData: threeFilterData,
  },
  decorators: [withMobileBreakpoint(390)],
}
