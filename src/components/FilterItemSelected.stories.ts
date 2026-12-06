import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { reactive, ref } from 'vue'
import FilterItemSelected from './FilterItemSelected.vue'
import ClearAllSelected from './ClearAllSelected.vue'

const meta = {
  title: 'Form Controls/FilterItemSelected',
  component: FilterItemSelected,
  tags: ['autodocs'],
  render: (args) => ({
    components: { FilterItemSelected },
    setup() {
      return { args: reactive(args) }
    },
    template: '<FilterItemSelected v-bind="args" />',
  }),
  argTypes: {
    label: {
      control: 'text',
      description: 'Text displayed inside the chip',
    },
    removedItem: {
      control: 'object',
      description:
        'Optional payload emitted with the `remove` event — typically the filter item object',
    },
  },
  args: {
    label: 'Europe',
  },
} as Meta<typeof FilterItemSelected>

export default meta
type Story = StoryObj<typeof meta>

/** A single active filter chip */
export const Default: Story = {
  name: 'Default',
}

/** Multiple chips side-by-side, as they appear on a results page */
export const MultipleChips: Story = {
  name: 'Multiple chips',
  render: () => ({
    components: { FilterItemSelected },
    setup() {
      const chips = ref([
        { label: 'Europe', value: 'europe' },
        { label: 'Luxury', value: 'luxury' },
        { label: 'Beach & Sun', value: 'beach' },
      ])
      const remove = (item: { value: string }) => {
        chips.value = chips.value.filter((c) => c.value !== item.value)
      }
      return { chips, remove }
    },
    template: `
      <div class="flex flex-wrap gap-sp-xs p-4">
        <FilterItemSelected
          v-for="chip in chips"
          :key="chip.value"
          :label="chip.label"
          :removedItem="chip"
          @remove="remove"
        />
      </div>
    `,
  }),
}

/** Chips alongside the ClearAllSelected companion component */
export const WithClearAll: Story = {
  name: 'With Clear All',
  render: () => ({
    components: { FilterItemSelected, ClearAllSelected },
    setup() {
      const chips = ref([
        { label: 'Europe', value: 'europe' },
        { label: 'Luxury', value: 'luxury' },
      ])
      const remove = (item: { value: string }) => {
        chips.value = chips.value.filter((c) => c.value !== item.value)
      }
      const clearAll = () => {
        chips.value = []
      }
      return { chips, remove, clearAll }
    },
    template: `
      <div class="flex flex-wrap gap-sp-xs p-4">
        <FilterItemSelected
          v-for="chip in chips"
          :key="chip.value"
          :label="chip.label"
          :removedItem="chip"
          @remove="remove"
        />
        <ClearAllSelected v-if="chips.length" @clearAll="clearAll" />
      </div>
    `,
  }),
}
