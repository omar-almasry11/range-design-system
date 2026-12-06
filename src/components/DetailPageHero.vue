<script lang="ts" setup>
import AtAGlance, { type AtAGlanceItemData } from './AtAGlance.vue'
import DetailPageHeader from './DetailPageHeader.vue'
import ImageGallery, { type GalleryImage } from './ImageGallery.vue'
import ShareBar from './ShareBar.vue'

// The top of a profile page (hotel, cruise line, …): title, the "at a
// glance" facts, the photo gallery, share links and the intro. On desktop
// they stack in that order; below 1024px the facts move under the gallery so
// the photos come first.
withDefaults(
  defineProps<{
    title?: string
    /** Shown above the title, e.g. "Puerto Morelos, Quintana Roo, Mexico". */
    location?: string
    /** Links the location line, e.g. a ship's cruise line page. */
    locationHref?: string
    /** Star rating under the title; 0 hides it. */
    rating?: number
    facts?: AtAGlanceItemData[]
    images?: GalleryImage[]
    galleryLabel?: string
    /** Intro as HTML (rendered rich text). */
    description?: string
    shareButtons?: string[]
  }>(),
  {
    title: '',
    location: '',
    locationHref: '',
    rating: 0,
    facts: () => [],
    images: () => [],
    galleryLabel: 'Photo gallery',
    description: '',
    shareButtons: () => ['facebook', 'instagram', 'link'],
  },
)
</script>

<template>
  <section
    class="body-container flex w-full flex-col items-center gap-sp-l text-primary max-scr-1024:gap-[40px]"
  >
    <div class="max-scr-1024:order-1">
      <DetailPageHeader
        :location="location"
        :location-href="locationHref"
        :rating="rating"
        :title="title"
      />
    </div>
    <!-- items-center stops flex children stretching, so anything full-bleed
         (the facts, the gallery) has to claim its width explicitly. -->
    <div v-if="facts.length" class="w-full max-scr-1024:order-4">
      <AtAGlance :items="facts" :show-title="false" title="At a glance" />
    </div>
    <div v-if="images.length" class="w-full max-scr-1024:order-3">
      <ImageGallery :images="images" :label="galleryLabel" autoplay />
    </div>
    <div class="max-scr-1024:order-2">
      <ShareBar :buttons="shareButtons" />
    </div>
    <div
      v-if="description"
      class="w-[min(100%-32px,860px)] text-center font-secondary text-[24px] leading-[1.4] font-light max-scr-1024:order-5 max-scr-768:w-full max-scr-768:text-[22px] [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
      v-html="description"
    />
  </section>
</template>
