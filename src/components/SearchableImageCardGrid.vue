<script lang="ts" setup>
import { computed, ref } from 'vue'
import ImageCardGrid from './ImageCardGrid.vue'
import type { ImageCardItem } from './ImageCard.vue'
import SearchBar from './SearchBar.vue'
import SearchEmptyState from './SearchEmptyState.vue'
import {
  createSearchMatcher,
  hasSearchQuery,
  toSearchText,
} from '../internal/utils/search'

/**
 * A grid of image cards with a search bar that narrows it by title, and an
 * empty state when nothing matches (the travel guides list). Cards are
 * sorted A–Z on their visible text, accents folded ("Côte d'Azur" sorts
 * among the Cs).
 */
const props = withDefaults(
  defineProps<{
    items?: ImageCardItem[]
    placeholder?: string
    /** Sort A–Z by title. Off keeps the given order. */
    sort?: boolean
    layout?: 'fluid' | 'columns'
    headingLevel?: 'h2' | 'h3' | 'h4'
  }>(),
  {
    items: () => [],
    placeholder: 'Search…',
    sort: true,
    layout: 'columns',
    headingLevel: 'h2',
  },
)

const query = ref('')
const collator = new Intl.Collator('en', { sensitivity: 'base' })

const sorted = computed(() =>
  props.sort
    ? [...props.items].sort((a, b) =>
        collator.compare(toSearchText(a.title), toSearchText(b.title)),
      )
    : props.items,
)

const visible = computed(() => {
  const matches = createSearchMatcher(query.value)
  return sorted.value.filter((item) => matches(item.title))
})

const noResults = computed(
  () => hasSearchQuery(query.value) && !visible.value.length,
)
</script>

<template>
  <div class="flex w-full flex-col gap-sp-ml">
    <SearchBar v-model="query" :placeholder="placeholder" />
    <ImageCardGrid
      v-if="visible.length"
      :items="visible"
      :layout="layout"
      :heading-level="headingLevel"
    />
    <SearchEmptyState :query="query" :visible="noResults" />
  </div>
</template>
