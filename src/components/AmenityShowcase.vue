<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'

export interface AmenityShowcaseItem {
  title: string
  /** Pre-rendered rich text. The caller owns the markup. */
  body?: string
  image?: string
  imageAlt?: string
}

/**
 * - `split`   — image and copy side by side from 1024px (one row per item),
 *               stacked below. The single-amenity offer section.
 * - `stacked` — each item is an image with its copy underneath, two items to
 *               a row from 1024px. The two-vertical-amenities offer section.
 */
export type AmenityShowcaseVariant = 'split' | 'stacked'

const props = withDefaults(
  defineProps<{
    items?: AmenityShowcaseItem[]
    variant?: AmenityShowcaseVariant
    /** Optional section heading, e.g. "Amenity". */
    title?: string
    headingLevel?: 'h2' | 'h3'
    /** Level of each item title — one below `headingLevel`. */
    itemHeadingLevel?: 'h3' | 'h4'
  }>(),
  {
    items: () => [],
    variant: 'split',
    title: '',
    headingLevel: 'h2',
    itemHeadingLevel: 'h3',
  },
)

const visibleItems = computed(() =>
  props.items.filter((item) => item && (item.title || item.image)),
)

// `split` gives each item its own row; `stacked` puts them all in one.
const rows = computed(() =>
  props.variant === 'split'
    ? visibleItems.value.map((item) => [item])
    : [visibleItems.value],
)

// `split`: the item's image and copy are the row's two columns.
// `stacked`: each item is a column, image over copy.
const ITEM: Record<AmenityShowcaseVariant, string> = {
  split: 'contents',
  stacked: 'flex flex-col gap-sp-l',
}

// Half the content row from 1024px in both variants (one image per column).
const IMAGE_SIZES = '(min-width: 1440px) 680px, (min-width: 1024px) 48vw, 100vw'
</script>

<template>
  <div
    v-if="visibleItems.length"
    class="flex w-full max-w-sp-scr-1440 flex-col gap-sp-xl text-primary"
  >
    <component
      :is="headingLevel"
      v-if="title"
      data-part="title"
      class="m-0 mb-sp-m type-heading-2"
    >
      {{ title }}
    </component>

    <!-- One column, two from 1024px. In `split` a row is one item
         (image | copy); in `stacked` a row holds every item (image over
         copy, side by side). -->
    <div
      v-for="(group, groupIndex) in rows"
      :key="groupIndex"
      data-part="row"
      class="grid w-full grid-cols-1 gap-sp-xl scr-1024:grid-cols-2"
    >
      <div
        v-for="(item, index) in group"
        :key="`${groupIndex}-${index}`"
        data-part="item"
        :class="ITEM[variant]"
      >
        <BaseImage
          v-if="item.image"
          image-class="block h-auto w-full"
          :url="item.image"
          :alt="item.imageAlt"
          :width="680"
          :sizes="IMAGE_SIZES"
        />
        <div class="flex flex-col gap-sp-m">
          <component
            :is="itemHeadingLevel"
            data-part="item-title"
            class="m-0 type-heading-3"
          >
            {{ item.title }}
          </component>
          <div
            v-if="item.body"
            data-part="body"
            class="type-body-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
            v-html="item.body"
          />
        </div>
      </div>
    </div>
  </div>
</template>
