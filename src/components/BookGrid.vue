<template>
  <ul
    v-if="items.length"
    class="m-0 w-full list-none p-0"
    :class="rootClass"
    :style="{
      '--book-grid-columns': columns,
      '--book-grid-size': size ? `${BOOK_SIZES[size]}px` : undefined,
    }"
  >
    <li
      v-for="(item, index) in items"
      :key="`${index}-${item.href}`"
      class="m-0 p-0"
      :class="ITEM[layout]"
    >
      <Book
        v-bind="item"
        :class="BOOK[layout]"
        :variant="variant"
        :color="color"
        :heading-level="headingLevel"
        :width="layout === 'grid' ? '100%' : shelfBookWidth"
        :image-sizes="imageSizes"
      />
    </li>
  </ul>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import Book from './Book.vue'
import type { BookItem, BookTone, BookVariant } from './Book.vue'
import { BOOK_SIZES, type BookSize } from './bookSizes'

/**
 * - `grid`  — 2 columns on phones, 3 on tablets and up to `columns` from
 *             1024px. Books fill the columns, or with `size` stay that size
 *             from 768px (phones still fill their two columns).
 * - `shelf` — books stand on a shelf at a fixed width and scroll sideways
 *             when they don't fit (concept; not used on the site yet).
 */
export type BookGridLayout = 'grid' | 'shelf'

const props = withDefaults(
  defineProps<{
    items?: BookItem[]
    layout?: BookGridLayout
    /** Desktop columns for `grid`. */
    columns?: number
    /** `grid`: keep books at this named size instead of filling the columns. */
    size?: BookSize
    variant?: BookVariant
    color?: BookTone | string
    /** Match the page outline; book titles are headings. */
    headingLevel?: 'h2' | 'h3' | 'h4'
    /** Book width on the shelf (px or CSS length). */
    shelfBookWidth?: number | string
  }>(),
  {
    items: () => [],
    layout: 'grid',
    columns: 6,
    size: undefined,
    variant: 'stripe',
    color: 'ink',
    headingLevel: 'h3',
    shelfBookWidth: 180,
  },
)

// Grid: the books are the cells' width.
const GRID =
  'grid grid-cols-2 gap-x-sp-m gap-y-sp-xl scr-768:grid-cols-3 scr-768:gap-x-sp-ml scr-1024:grid-cols-[repeat(var(--book-grid-columns),minmax(0,1fr))] scr-1024:gap-x-sp-l'

// Sized: the columns are the book's width, left-aligned.
const GRID_SIZED =
  'grid grid-cols-2 gap-x-sp-m gap-y-sp-xl scr-768:grid-cols-[repeat(3,var(--book-grid-size))] scr-768:gap-x-sp-ml scr-1024:grid-cols-[repeat(var(--book-grid-columns),var(--book-grid-size))] scr-1024:gap-x-sp-l'

// Shelf: a row of books standing on a ledge. The bottom padding is the
// ledge's height (drawn by `.book-shelf` in the style block).
const SHELF =
  'book-shelf relative flex snap-x snap-proximity items-end gap-sp-ml overflow-x-auto px-sp-l pt-sp-ml pb-[28px]'

const rootClass = computed(() =>
  props.layout === 'shelf' ? SHELF : props.size ? GRID_SIZED : GRID,
)

const ITEM: Record<BookGridLayout, string> = {
  grid: '',
  // Flex, so the inline-flex book doesn't sit on a text baseline above the
  // ledge.
  shelf: 'flex flex-none snap-start',
}

// In a grid cell the book is a block-level flex box (`!`: Book sets
// `inline-flex` on its own root).
const BOOK: Record<BookGridLayout, string> = {
  grid: 'flex!',
  shelf: '',
}

const imageSizes = computed(() =>
  props.layout === 'grid' && props.size
    ? `(min-width: 768px) ${BOOK_SIZES[props.size]}px, 50vw`
    : props.layout === 'grid'
      ? `(min-width: 1024px) ${Math.ceil(1216 / props.columns)}px, (min-width: 768px) 33vw, 50vw`
      : typeof props.shelfBookWidth === 'number'
        ? `${props.shelfBookWidth}px`
        : '200px',
)
</script>

<style scoped>
/* The shelf's ledge is a drawing (two stacked gradients): no utility form. */
.book-shelf {
  background:
    linear-gradient(
        to bottom,
        transparent calc(100% - 28px),
        #e9e4dc calc(100% - 28px),
        #e9e4dc calc(100% - 16px),
        #d8d1c6 calc(100% - 16px),
        #d8d1c6 calc(100% - 12px),
        transparent calc(100% - 12px)
      )
      no-repeat,
    radial-gradient(
        60% 12px at 50% calc(100% - 6px),
        rgba(2, 6, 23, 0.12),
        transparent
      )
      no-repeat;
}
</style>
