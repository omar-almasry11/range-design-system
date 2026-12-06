<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import AdvisorCard, { type AdvisorCardItem } from './AdvisorCard.vue'
import ArrowLabel from './ArrowLabel.vue'
import CtaButton from './CtaButton.vue'
import DirectoryFilters, {
  type FilterDimension,
  type FilterItem,
} from './DirectoryFilters.vue'
import SearchBar from './SearchBar.vue'
import SearchEmptyState from './SearchEmptyState.vue'
import { createSearchMatcher, hasSearchQuery } from '../internal/utils/search'

/**
 * The advisors directory: a name search, the filter bar (which drives the
 * URL), the advisor cards paged with "Show More", and — when the page lists
 * a hand-picked selection — a note with a way back to everyone.
 */
const props = withDefaults(
  defineProps<{
    advisors?: AdvisorCardItem[]
    filters?: FilterDimension[]
    filterData?: Record<string, FilterItem[]>
    /** Set when only a picked selection is shown (e.g. from a showcase). */
    selection?: boolean
    allHref?: string
    searchPlaceholder?: string
    initialCount?: number
    increment?: number
  }>(),
  {
    advisors: () => [],
    filters: () => [],
    filterData: () => ({}),
    selection: false,
    allHref: '/advisors',
    searchPlaceholder: 'Search advisors by name…',
    initialCount: 6,
    increment: 6,
  },
)

const query = ref('')
const visibleCount = ref(props.initialCount)
watch(query, () => {
  visibleCount.value = props.initialCount
})

const matching = computed(() => {
  const matches = createSearchMatcher(query.value)
  return props.advisors.filter((advisor) => matches(advisor.name))
})
const visible = computed(() => matching.value.slice(0, visibleCount.value))
const noResults = computed(
  () => hasSearchQuery(query.value) && matching.value.length === 0,
)
</script>

<template>
  <div class="flex w-full flex-col items-center gap-sp-ml">
    <SearchBar v-model="query" :placeholder="searchPlaceholder" />
    <DirectoryFilters
      v-if="filters.length"
      class="mb-sp-2xl"
      :filters="filters"
      :filter-data="filterData"
    />
    <p
      v-if="selection"
      data-part="note"
      class="m-0 flex w-full flex-wrap items-center gap-x-sp-m gap-y-sp-s type-subtitle-3 text-primary"
    >
      <span>
        Showing {{ advisors.length }} featured
        {{ advisors.length === 1 ? 'advisor' : 'advisors' }}
      </span>
      <a :href="allHref" class="text-primary no-underline">
        <ArrowLabel text="View all advisors" />
      </a>
    </p>
    <SearchEmptyState :query="query" :visible="noResults" />
    <ul
      v-if="!noResults"
      data-part="grid"
      class="m-0 grid w-full list-none grid-cols-1 items-stretch gap-sp-l p-0 scr-1024:grid-cols-3"
    >
      <li v-for="advisor in visible" :key="advisor.id">
        <AdvisorCard v-bind="advisor" />
      </li>
    </ul>
    <CtaButton
      v-if="visibleCount < matching.length"
      data-part="more"
      secondary
      load-more
      @click="visibleCount += increment"
    >
      Show More
    </CtaButton>
  </div>
</template>
