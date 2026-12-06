<template>
  <div
    data-part="directory-card-grid"
    class="relative flex w-full flex-col items-center"
  >
    <!-- Places cards only; everything inside a card is DirectoryCard's. -->
    <ul
      v-if="items.length"
      class="m-0 flex w-full max-w-sp-scr-1440 list-none flex-col flex-wrap content-start items-stretch gap-sp-xl p-0 scr-1024:flex-row scr-1024:gap-x-sp-l scr-1024:gap-y-sp-2xl"
    >
      <!-- Two per row from 1024px; the card stretches to the row's height. -->
      <li
        v-for="(item, index) in visibleItems"
        :key="`${index}-${item.href}`"
        class="flex w-full shrink grow flex-col scr-1024:w-auto scr-1024:max-w-[640px] scr-1024:basis-[40%]"
      >
        <DirectoryCard
          class="flex-1"
          v-bind="item"
          :heading-level="headingLevel"
        />
      </li>
    </ul>

    <slot v-else name="empty" />

    <div
      v-if="hasMore"
      class="mt-sp-xl flex w-full justify-center scr-1024:mt-sp-2xl"
    >
      <CtaButton secondary load-more @click="showMore">
        {{ loadMoreLabel }}
      </CtaButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import CtaButton from './CtaButton.vue'
import DirectoryCard from './DirectoryCard.vue'
import type { DirectoryCardItem } from './DirectoryCard.vue'

const props = withDefaults(
  defineProps<{
    /** The full result set; the grid pages through it client-side. */
    items?: DirectoryCardItem[]
    /** Cards shown before the first "Show More". */
    initialCount?: number
    /** Cards added per "Show More" click. */
    increment?: number
    loadMoreLabel?: string
    /** Match the page outline; the card titles are headings. */
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    items: () => [],
    initialCount: 6,
    increment: 6,
    loadMoreLabel: 'Show More',
    headingLevel: 'h2',
  },
)

const emit = defineEmits<{
  /** After a click, with the new number of visible cards. */
  showMore: [visibleCount: number]
}>()

const visibleCount = ref(props.initialCount)

// A new result set (search, filters) starts again from the first page.
watch(
  () => [props.items, props.initialCount],
  () => {
    visibleCount.value = props.initialCount
  },
)

const visibleItems = computed(() => props.items.slice(0, visibleCount.value))
const hasMore = computed(() => props.items.length > visibleCount.value)

const showMore = () => {
  visibleCount.value += props.increment
  emit('showMore', Math.min(visibleCount.value, props.items.length))
}
</script>
