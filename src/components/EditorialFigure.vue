<script lang="ts" setup>
import { computed } from 'vue'
import FigureBlock from './FigureBlock.vue'

/**
 * `wide` is the editorial column (75%, capped at 1300px, from 1024px).
 * `narrow` caps the figure at 664px and centres it; `square` does the same
 * and crops the image to 1:1. `inset` runs the full row with the offers
 * pages' 107px gutters from 1024px.
 */
export type EditorialFigureVariant = 'wide' | 'narrow' | 'square' | 'inset'

const props = withDefaults(
  defineProps<{
    image?: string
    alt?: string
    caption?: string
    credits?: string
    variant?: EditorialFigureVariant
    /** Pass true only for an above-the-fold image — it drives LCP priority. */
    priority?: boolean
  }>(),
  {
    image: '',
    alt: '',
    caption: '',
    credits: '',
    variant: 'wide',
    priority: false,
  },
)

// The width of the figure from 1024px. FigureBlock keeps the image's own
// ratio; the square slot crops it.
const VARIANT: Record<
  EditorialFigureVariant,
  { root: string; measure: string }
> = {
  wide: { root: '', measure: 'scr-1024:max-w-[min(75%,1300px)]' },
  narrow: { root: '', measure: 'scr-1024:max-w-article' },
  square: {
    root: '[&_img]:aspect-square [&_img]:object-cover',
    measure: 'scr-1024:max-w-article',
  },
  inset: { root: '', measure: 'scr-1024:px-[107px]' },
}

/** The image request for each slot: 664px for the narrow ones, the offers
 *  row's 1109px for `inset`, the editorial column otherwise. */
const imageAttrs = computed(() => {
  switch (props.variant) {
    case 'narrow':
      return { width: 664, sizes: '(min-width: 1024px) 664px, 100vw' }
    case 'square':
      return {
        width: 664,
        height: 664,
        sizes: '(min-width: 1024px) 664px, 100vw',
      }
    case 'inset':
      return { width: 1109, sizes: '(min-width: 1024px) 1109px, 100vw' }
    default:
      return {}
  }
})
</script>

<template>
  <div
    v-if="image"
    class="relative flex w-full flex-col items-center"
    :class="VARIANT[variant].root"
  >
    <div class="w-full max-w-sp-scr-1440" :class="VARIANT[variant].measure">
      <FigureBlock
        :image="image"
        :alt="alt"
        :caption="caption"
        :credits="credits"
        :priority="priority"
        v-bind="imageAttrs"
      />
    </div>
  </div>
</template>
