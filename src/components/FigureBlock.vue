<script lang="ts" setup>
import BaseImage from './BaseImage.vue'

withDefaults(
  defineProps<{
    image?: string
    alt?: string
    /** Caption under the image. Rendered as HTML. */
    caption?: string
    /** Photo credit under the caption. Rendered as HTML. */
    credits?: string
    /** Pass true only for an above-the-fold image — it drives LCP priority. */
    priority?: boolean
    /**
     * Reference width and the `sizes` hint. The defaults suit the 75%
     * editorial column (76vw tracks it, the CSS caps the rest); narrower
     * slots pass their own.
     */
    width?: number
    height?: number
    sizes?: string
  }>(),
  {
    image: '',
    alt: '',
    caption: '',
    credits: '',
    priority: false,
    width: 1200,
    height: undefined,
    sizes: '(min-width: 1024px) 76vw, 100vw',
  },
)
</script>

<template>
  <figure v-if="image" class="m-0 flex w-full flex-col gap-sp-s text-primary">
    <!-- No max-width of its own: the section decides how wide this runs, so
         it can never disagree with the blocks above and below it. -->
    <BaseImage
      :url="image"
      :alt="alt"
      image-class="block h-auto w-full"
      :width="width"
      :height="height"
      :sizes="sizes"
      :priority="priority"
    />

    <figcaption v-if="caption || credits" class="flex flex-col gap-sp-s">
      <span
        v-if="caption"
        class="type-subtitle-4 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        v-html="caption"
      />
      <span
        v-if="credits"
        class="type-caption-1 text-neutral-500 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        v-html="credits"
      />
    </figcaption>
  </figure>
</template>
