<template>
  <section
    class="relative flex flex-col w-full max-w-sp-scr-1440 min-w-0"
    aria-label="Directory filters"
  >
    <div class="w-full min-w-0 flex flex-col gap-sp-l">

      <!-- Filter bar — responsive grid, stacks on narrow screens -->
      <div class="w-full max-w-full min-w-0 border-t border-b border-neutral-400 py-sp-l">
        <div
          class="grid w-full min-w-0 gap-x-sp-m gap-y-sp-l justify-items-start
                 grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),max-content))]
                 max-[500px]:grid-cols-1 max-[500px]:justify-items-stretch
                 scr-768:gap-x-sp-l scr-1240:gap-x-sp-xl"
        >
          <FilterMultipleSelector
            v-for="dim in filters"
            :key="dim.key"
            :data="internalLists[dim.key]"
            :placeholder="dim.placeholder"
            :icon="dim.icon"
            @selected="onDimensionSelected(dim.key, $event)"
          />
        </div>
      </div>

      <!-- Active-filter chips -->
      <ul
        v-if="selectedFilters.length"
        class="flex flex-wrap gap-sp-xs w-full list-none p-0 m-0"
        aria-label="Active filters"
      >
        <li
          v-for="(item, index) in selectedFilters"
          :key="`chip-${item.type}-${item.value}-${index}`"
        >
          <FilterItemSelected
            :label="item.title"
            :removedItem="item"
            @remove="removeFilter"
          />
        </li>
        <li v-if="selectedFilters.length >= 2">
          <ClearAllSelected @clearAll="clearFilters" />
        </li>
      </ul>

    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import FilterMultipleSelector from './FilterMultipleSelector.vue'
import FilterItemSelected from './FilterItemSelected.vue'
import ClearAllSelected from './ClearAllSelected.vue'

// ─── Exported types ────────────────────────────────────────────────────────────

export interface FilterDimension {
  /** URL query param key, e.g. 'countries' */
  key: string
  /** Dropdown label, e.g. 'Country' */
  placeholder: string
  /** DynamicIcon name, e.g. 'country-flag' */
  icon: string
}

export interface FilterItem {
  /** Unique slug identifier used for URL params */
  value: string
  /** Display label */
  title: string
  selected: boolean
}

// ─── Props ─────────────────────────────────────────────────────────────────────

const props = withDefaults(defineProps<{
  /** Filter dimension configuration — the only thing that varies between directories */
  filters?: FilterDimension[]
  /**
   * Pre-normalised filter items keyed by FilterDimension.key.
   * The caller populates this in onMounted after mapping CMS data to FilterItem[].
   * DirectoryFilters watches this prop and self-initialises when it arrives.
   */
  filterData?: Record<string, FilterItem[]>
  /**
   * Other query params to drop when a filter changes, e.g. `advisors` (a
   * selection of advisors linked from the Advisor Match Showcase), so
   * filtering searches the whole directory rather than within it.
   */
  dropOnChange?: string[]
}>(), {
  filters: () => [],
  filterData: () => ({}),
  dropOnChange: () => []
})

// ─── Internal reactive state ───────────────────────────────────────────────────

const internalLists = ref<Record<string, FilterItem[]>>({})
const selectedFilters = ref<(FilterItem & { type: string })[]>([])

// ─── Core filter logic ─────────────────────────────────────────────────────────

const rebuildSelectedFilters = () => {
  selectedFilters.value = props.filters.flatMap(dim =>
    (internalLists.value[dim.key] ?? [])
      .filter(item => item.selected)
      .map(item => ({ ...item, type: dim.key }))
  )
}

const applyQuerySelection = (key: string) => {
  const param = new URLSearchParams(window.location.search).get(key)
  if (!param) return
  const values = param.split(',')
  ;(internalLists.value[key] ?? []).forEach(item => {
    if (values.includes(String(item.value))) item.selected = true
  })
}

watch(
  () => props.filterData,
  (newData) => {
    if (!newData || !Object.keys(newData).length) return

    const copy: Record<string, FilterItem[]> = {}
    for (const [key, items] of Object.entries(newData)) {
      copy[key] = items.map(item => ({ ...item }))
    }
    internalLists.value = copy

    props.filters.forEach(dim => applyQuerySelection(dim.key))
    rebuildSelectedFilters()
  },
  { immediate: true }
)

const onDimensionSelected = (key: string, currentSelected: FilterItem[]) => {
  ;(internalLists.value[key] ?? []).forEach(item => {
    item.selected = currentSelected.some(s => s.value === item.value)
  })
  rebuildSelectedFilters()
  updateQueryParam()
}

const removeFilter = (removedItem: FilterItem & { type: string }) => {
  if (!removedItem) return
  const match = (internalLists.value[removedItem.type] ?? []).find(item => item.value === removedItem.value)
  if (match) match.selected = false
  rebuildSelectedFilters()
  updateQueryParam()
}

const clearFilters = () => {
  window.location.href = window.location.origin + window.location.pathname
}

const updateQueryParam = () => {
  const params = new URLSearchParams(window.location.search)
  props.dropOnChange.forEach(key => params.delete(key))

  props.filters.forEach(dim => {
    const selected = (internalLists.value[dim.key] ?? [])
      .filter(item => item.selected)
      .map(item => item.value)

    if (selected.length) {
      params.set(dim.key, [...new Set(selected)].join(','))
    } else {
      params.delete(dim.key)
    }
  })

  const base = window.location.origin + window.location.pathname
  const qs = params.toString()
  window.location.href = qs ? `${base}?${qs}` : base
}
</script>
