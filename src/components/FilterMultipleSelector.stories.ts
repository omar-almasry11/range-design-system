import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { onMounted, onUnmounted, reactive } from 'vue'
import FilterMultipleSelector from './FilterMultipleSelector.vue'
import { uiStore } from '../internal/stores/UIstore'

// ─── Shared mock data ──────────────────────────────────────────────────────────

const destinationItems = [
  { value: 'africa', title: 'Africa', selected: false },
  { value: 'asia', title: 'Asia', selected: false },
  { value: 'caribbean', title: 'Caribbean', selected: false },
  { value: 'europe', title: 'Europe', selected: false },
  { value: 'latin-america', title: 'Latin America', selected: false },
  { value: 'middle-east', title: 'Middle East', selected: false },
  { value: 'north-america', title: 'North America', selected: false },
  { value: 'oceania', title: 'Oceania & South Pacific', selected: false },
]

const preselectedItems = destinationItems.map((item) =>
  item.value === 'europe' || item.value === 'asia'
    ? { ...item, selected: true }
    : { ...item },
)

const partnerItems = [
  { value: 'amawaterways', title: 'AmaWaterways', selected: false },
  { value: 'royal-caribbean', title: 'Royal Caribbean', selected: false },
  { value: 'cruise-partner-3', title: 'Cruise Partner 3', selected: false },
]

/** Decorator that forces Pinia `isMobileBreakPoint` to true so the full-screen overlay renders correctly. */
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

/** Decorator that wraps the story in the same `.dark` ancestor + `--color-primary` override `awards-partner-filter.vue` uses. */
function withDarkAwardsScope() {
  return () => ({
    template: `
      <div class="dark rounded-2xl bg-[#231f20] p-8" style="--color-primary: #f2f2f7">
        <story />
      </div>
    `,
  })
}

// ─── Meta ──────────────────────────────────────────────────────────────────────

const meta = {
  title: 'Form Controls/FilterMultipleSelector',
  component: FilterMultipleSelector,
  tags: ['autodocs'],
  render: (args) => ({
    components: { FilterMultipleSelector },
    setup() {
      return { args: reactive(args) }
    },
    template: '<div class="p-8"><FilterMultipleSelector v-bind="args" /></div>',
  }),
  argTypes: {
    placeholder: {
      control: 'text',
      description:
        'Label shown on the trigger button and the mobile panel header',
    },
    icon: {
      control: 'text',
      description:
        'Icon name passed to DynamicIcon — rendered beside the placeholder',
    },
    data: {
      control: false,
      description:
        'Array of selectable filter items (`{ value, title, selected }`)',
    },
  },
  args: {
    placeholder: 'Destination',
    icon: 'location-illustration',
    data: destinationItems,
  },
} as Meta<typeof FilterMultipleSelector>

export default meta
type Story = StoryObj<typeof meta>

// ─── Stories ───────────────────────────────────────────────────────────────────

/** Default dropdown — click the trigger to open it */
export const Default: Story = {
  name: 'Default',
}

/** Opens with two items already checked */
export const WithPreselection: Story = {
  name: 'With preselection',
  args: {
    data: preselectedItems,
  },
}

/** A longer list to confirm the scrollable items panel */
export const LongList: Story = {
  name: 'Long list (scrollable)',
  args: {
    placeholder: 'Cruise Line',
    icon: 'ship-illustration-sm',
    data: [
      { value: 'atlas', title: 'Atlas Ocean Voyages', selected: false },
      { value: 'azamara', title: 'Azamara', selected: false },
      { value: 'celebrity', title: 'Celebrity Cruises', selected: false },
      { value: 'cunard', title: 'Cunard', selected: false },
      { value: 'explora', title: 'Explora Journeys', selected: false },
      { value: 'msc', title: 'MSC Cruises', selected: false },
      { value: 'norwegian', title: 'Norwegian Cruise Line', selected: false },
      { value: 'oceania', title: 'Oceania Cruises', selected: false },
      { value: 'princess', title: 'Princess Cruises', selected: false },
      { value: 'regent', title: 'Regent Seven Seas', selected: false },
      { value: 'royal-caribbean', title: 'Royal Caribbean', selected: false },
      { value: 'seabourn', title: 'Seabourn', selected: false },
      { value: 'silversea', title: 'Silversea', selected: false },
      { value: 'viking', title: 'Viking Ocean', selected: false },
      { value: 'windstar', title: 'Windstar Cruises', selected: false },
    ],
  },
}

/** Mobile viewport — the dropdown becomes a full-screen overlay */
export const MobileViewport: Story = {
  name: 'Mobile viewport (full-screen overlay)',
  args: {
    data: destinationItems,
  },
  decorators: [withMobileBreakpoint(390)],
}

/** Dark theme, as used on the Range Best Awards voting page's "Filter by Partner" dropdown */
export const AwardsDarkTheme: Story = {
  name: 'Dark theme (Awards)',
  args: {
    placeholder: 'Filter by Partner',
    icon: 'star',
    data: partnerItems,
  },
  decorators: [withDarkAwardsScope()],
}
