<template>
  <div
    data-part="image-card-grid"
    class="relative flex w-full flex-col items-center"
  >
    <!-- The grid only places cards; everything inside a card is ImageCard's.
         Full width in both layouts: cards are absolutely layered ratio boxes
         with no intrinsic width, so a shrink-to-fit wrapper would collapse
         to 0. No outer padding: the Section (or whatever places the grid)
         owns the space around it. -->
    <div
      class="w-full max-w-sp-scr-1440"
      :class="[INNER[layout], stackOnMobile ? STACK : DISPLAY[layout]]"
    >
      <ImageCard
        v-for="(card, index) in items"
        :key="`${index}-${card.href}`"
        v-bind="card"
        :class="cardClass"
        :variant="variant"
        :heading-level="headingLevel"
        :image-width="imageAttrs?.width"
        :image-height="imageAttrs?.height"
        :image-sizes="imageAttrs?.sizes"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import ImageCard from './ImageCard.vue'
import type { ImageCardItem } from './ImageCard.vue'

const props = withDefaults(
  defineProps<{
    items?: ImageCardItem[]
    /** `portrait` is 4:5, `landscape` is 664:435. */
    variant?: 'portrait' | 'landscape'
    /**
     * `fluid` wraps cards that grow to fill each row, so a short last row
     * stretches. `columns` is a fixed 2 / 3 column grid that leaves a short
     * last row aligned — use it wherever the item count changes at runtime
     * (search, filters), or a single result stretches full width.
     */
    layout?: 'fluid' | 'columns'
    /** Match the page outline; the card titles are headings. */
    headingLevel?: 'h2' | 'h3' | 'h4'
    /** Single column below 1024px (fluid layout only). */
    stackOnMobile?: boolean
  }>(),
  {
    items: () => [],
    variant: 'portrait',
    layout: 'fluid',
    headingLevel: 'h3',
    stackOnMobile: false,
  },
)

type Layout = 'fluid' | 'columns'

const INNER: Record<Layout, string> = {
  fluid: 'flex-wrap scr-320:gap-sp-m scr-1024:gap-sp-l',
  columns: 'grid-cols-2 gap-sp-m scr-768:gap-sp-l scr-1024:grid-cols-3',
}

const DISPLAY: Record<Layout, string> = {
  fluid: 'flex',
  columns: 'grid',
}

// `stackOnMobile` replaces the layout's own display on the inner wrapper: a
// column from 320px, a row from 1024px.
const STACK = 'flex scr-320:flex-col scr-1024:flex-row'

// Fluid cards grow from a basis: two per row (three from 1024px), or, for
// landscape cards, one per row (two from 1024px).
const CARD = {
  portrait: 'shrink grow scr-320:basis-[40%] scr-1024:basis-[25%]',
  landscape: 'shrink grow scr-320:basis-full scr-1024:basis-[40%]',
}

// Stacked: in a wrapping column the card's width isn't definite when its
// height is resolved from aspect-ratio, so it collapses to 0 — give it the
// full width. The row basis and the growing only start at 1024px, since in
// a column they would act on height.
const CARD_STACKED = {
  portrait: 'shrink max-scr-1024:w-full scr-1024:grow scr-1024:basis-[25%]',
  landscape: 'shrink max-scr-1024:w-full scr-1024:grow scr-1024:basis-[40%]',
}

const cardClass = computed(() => {
  if (props.layout === 'columns') return 'w-full'
  return (props.stackOnMobile ? CARD_STACKED : CARD)[props.variant]
})

// The card's own defaults match the fluid slots. Columns are narrower on
// desktop, and pass a height so the box is reserved before load (CLS).
const imageAttrs = computed(() => {
  if (props.layout !== 'columns') return undefined
  const landscape = props.variant === 'landscape'
  return {
    width: landscape ? 664 : 480,
    height: landscape ? 435 : 600,
    sizes: '(min-width: 1024px) 32vw, 48vw',
  }
})
</script>
