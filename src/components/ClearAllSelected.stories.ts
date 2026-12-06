import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { computed, ref } from 'vue'
import ClearAllSelected from './ClearAllSelected.vue'
import FilterItemSelected from './FilterItemSelected.vue'

const meta = {
  title: 'Form Controls/ClearAllSelected',
  component: ClearAllSelected,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A "Clear All" chip that sits after the active filter chips. It renders a `FilterItemSelected` labelled "Clear All"; clicking anywhere on the chip emits `clearAll`. `DirectoryFilters` shows it once two or more filters are selected.',
      },
    },
  },
  argTypes: {
    onClearAll: {
      description: 'Emitted when the chip is clicked',
      table: { category: 'Events' },
    },
  },
} as Meta<typeof ClearAllSelected>

export default meta
type Story = StoryObj<typeof meta>

/** The chip on its own. The counter shows each `clearAll` emit. */
export const Default: Story = {
  name: 'Default',
  render: () => ({
    components: { ClearAllSelected },
    setup() {
      const clears = ref(0)
      return { clears }
    },
    template: `
      <div class="flex items-center gap-sp-m p-4">
        <ClearAllSelected @clearAll="clears++" />
        <span class="font-secondary text-sm">clearAll emitted: {{ clears }}</span>
      </div>
    `,
  }),
}

/**
 * As used in DirectoryFilters: it appears after the active chips once two or
 * more filters are selected, and clears them all.
 */
export const WithActiveFilters: Story = {
  name: 'With active filters',
  render: () => ({
    components: { ClearAllSelected, FilterItemSelected },
    setup() {
      const initial = [
        { label: 'Europe', value: 'europe' },
        { label: 'Luxury', value: 'luxury' },
        { label: 'Beach & Sun', value: 'beach' },
      ]
      const chips = ref([...initial])
      const showClearAll = computed(() => chips.value.length >= 2)
      const remove = (item: { value: string }) => {
        chips.value = chips.value.filter((c) => c.value !== item.value)
      }
      const clearAll = () => {
        chips.value = []
      }
      const reset = () => {
        chips.value = [...initial]
      }
      return { chips, showClearAll, remove, clearAll, reset }
    },
    template: `
      <div class="p-4">
        <ul class="m-0 flex list-none flex-wrap gap-sp-xs p-0">
          <li v-for="chip in chips" :key="chip.value">
            <FilterItemSelected
              :label="chip.label"
              :removedItem="chip"
              @remove="remove"
            />
          </li>
          <li v-if="showClearAll">
            <ClearAllSelected @clearAll="clearAll" />
          </li>
        </ul>
        <button
          v-if="!chips.length"
          type="button"
          class="mt-sp-m font-secondary text-sm underline"
          @click="reset"
        >
          Reset filters
        </button>
      </div>
    `,
  }),
}
