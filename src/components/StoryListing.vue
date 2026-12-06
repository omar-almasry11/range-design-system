<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import AdSlot from './AdSlot.vue'
import DirectoryFilters, {
  type FilterDimension,
  type FilterItem,
} from './DirectoryFilters.vue'
import StoryCardGrid, { type StoryCardItem } from './StoryCardGrid.vue'

/** The next page of stories, from the given offset. */
export type StoryListingLoader = (
  offset: number,
) => Promise<{ items: StoryCardItem[]; total?: number }>

/**
 * The /stories listing: the filter bar (which drives the URL), the stories
 * as portrait cards, an ad after the first few when there is one, and
 * "Show More" fetching the next page through `loadMore`. Where the stories
 * come from stays with the page.
 */
const props = withDefaults(
  defineProps<{
    items?: StoryCardItem[]
    /** Every story matching the current filters; Show More hides at this. */
    total?: number
    loadMore?: StoryListingLoader
    filters?: FilterDimension[]
    filterData?: Record<string, FilterItem[]>
    /** AdSlot props for the in-listing ad, or null for none. */
    ad?: Record<string, any> | null
    /** The ad goes after this many stories. */
    adAfter?: number
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    items: () => [],
    total: undefined,
    loadMore: undefined,
    filters: () => [],
    filterData: () => ({}),
    ad: null,
    adAfter: 6,
    headingLevel: 'h2',
  },
)

const list = ref<StoryCardItem[]>([...props.items])
const count = ref(props.total ?? props.items.length)
watch(
  () => [props.items, props.total],
  () => {
    list.value = [...props.items]
    count.value = props.total ?? props.items.length
  },
)

const loading = ref(false)
const hasMore = computed(
  () => !!props.loadMore && list.value.length < count.value,
)

async function onLoadMore() {
  if (!props.loadMore || loading.value || !hasMore.value) return
  loading.value = true
  try {
    const page = await props.loadMore(list.value.length)
    list.value.push(...page.items)
    count.value = page.total ?? count.value
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex w-full flex-col">
    <!-- No gap: the filters get their 64px margin here (DirectoryFilters
         itself has no outer spacing). -->
    <DirectoryFilters
      v-if="filters.length"
      class="mb-sp-2xl"
      :filters="filters"
      :filter-data="filterData"
    />
    <StoryCardGrid
      variant="portrait"
      :heading-level="headingLevel"
      :items="list"
      :insert-after="ad ? adAfter : undefined"
      :has-more="hasMore"
      :loading="loading"
      @load-more="onLoadMore"
    >
      <template v-if="ad" #insert>
        <AdSlot v-bind="ad" />
      </template>
    </StoryCardGrid>
  </div>
</template>
