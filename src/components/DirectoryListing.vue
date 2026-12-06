<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import DirectoryCardGrid from './DirectoryCardGrid.vue'
import type { DirectoryCardItem } from './DirectoryCard.vue'
import DirectoryFilters, {
  type FilterDimension,
  type FilterItem,
} from './DirectoryFilters.vue'
import SearchBar from './SearchBar.vue'
import SearchEmptyState from './SearchEmptyState.vue'
import { createSearchMatcher, hasSearchQuery } from '../internal/utils/search'

/**
 * A directory page's results (hotels, cruise lines, ships): the filter bar
 * (which drives the URL), an optional name search, and the cards, paged
 * with "Show More". The search matches a card's title and location, 300ms
 * after typing stops; descriptions are left out on purpose (words like
 * "beach" appear in most of them).
 */
const props = withDefaults(
  defineProps<{
    cards?: DirectoryCardItem[]
    filters?: FilterDimension[]
    filterData?: Record<string, FilterItem[]>
    /** Show the name search above the filters. */
    searchable?: boolean
    searchPlaceholder?: string
    initialCount?: number
    increment?: number
  }>(),
  {
    cards: () => [],
    filters: () => [],
    filterData: () => ({}),
    searchable: false,
    searchPlaceholder: 'Search…',
    initialCount: 6,
    increment: 6,
  },
)

const query = ref('')
const appliedQuery = ref('')
let debounce: ReturnType<typeof setTimeout> | undefined
watch(query, (value) => {
  clearTimeout(debounce)
  debounce = setTimeout(() => {
    appliedQuery.value = value
  }, 300)
})

const visibleCards = computed(() => {
  if (!props.searchable || !hasSearchQuery(appliedQuery.value)) {
    return props.cards
  }
  const matches = createSearchMatcher(appliedQuery.value)
  return props.cards.filter((card) => matches(card.title, card.location))
})

const noResults = computed(
  () => hasSearchQuery(appliedQuery.value) && !visibleCards.value.length,
)
</script>

<template>
  <div class="flex w-full flex-col">
    <!-- No gap: the filters get their 64px margin here (DirectoryFilters
         itself has no outer spacing). -->
    <SearchBar
      v-if="searchable"
      v-model="query"
      :placeholder="searchPlaceholder"
    />
    <DirectoryFilters
      v-if="filters.length"
      class="mb-sp-2xl"
      :filters="filters"
      :filter-data="filterData"
    />
    <SearchEmptyState :query="appliedQuery" :visible="noResults" />
    <DirectoryCardGrid
      v-if="!noResults"
      :items="visibleCards"
      :initial-count="initialCount"
      :increment="increment"
    />
  </div>
</template>
