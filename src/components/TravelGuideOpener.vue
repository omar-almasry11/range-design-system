<script lang="ts" setup>
import BaseImage from './BaseImage.vue'
import HeroExcerpt from './HeroExcerpt.vue'

/**
 * Centred editorial opener for a travel guide: optional partner lockup,
 * eyebrow, display-size h1, a 1360:765 lead image (square on mobile) and a
 * centred excerpt.
 */
withDefaults(
  defineProps<{
    /** The page's h1. Rendered as HTML. */
    title: string
    /** Small uppercase line above the title. Rendered as HTML. */
    eyebrow?: string
    /**
     * Partner name for partner-integrated guides. When set, a
     * "RANGE x {partnerName}" lockup sits above the eyebrow.
     */
    partnerName?: string
    image?: string
    imageAlt?: string
    /** Excerpt under the image, as an HTML string (rich text pre-rendered). */
    description?: string
  }>(),
  {
    eyebrow: '',
    partnerName: '',
    image: '',
    imageAlt: '',
    description: '',
  },
)
</script>

<template>
  <div class="flex w-full flex-col items-center gap-section-header">
    <!-- Layout only between its own parts: the Section around it owns the
         page gutter, width and the space above and below. Figma's travel
         guide opener stacks title block, image and excerpt 64px apart (32px
         on mobile), the image across the full content width. -->
    <div class="flex w-full flex-col items-center gap-section-header">
      <slot name="breadcrumbs" />

      <!-- Figma travel guide page: Caption 3 over the title. -->
      <div
        class="flex w-full flex-col items-center gap-sp-s scr-1024:w-4/5 scr-1024:gap-sp-m"
      >
        <p
          v-if="partnerName"
          data-part="lockup"
          class="m-0 text-center type-caption-3 uppercase"
        >
          RANGE
          <br />
          x
          <br />
          {{ partnerName }}
        </p>
        <p
          v-if="eyebrow"
          data-part="eyebrow"
          class="m-0 text-center type-caption-3 uppercase"
          v-html="eyebrow"
        />
        <h1 class="m-0 self-center text-center type-display-1" v-html="title" />
      </div>

      <!-- Square on mobile, 1360:765 from 1024px. -->
      <BaseImage
        v-if="image"
        image-class="aspect-square w-full object-cover scr-1024:aspect-1360/765"
        :url="image"
        :alt="imageAlt"
        :width="1360"
        :height="765"
        sizes="(min-width: 1440px) 1360px, 100vw"
      />

      <HeroExcerpt data-part="excerpt" :html="description" />
    </div>
  </div>
</template>
