<script lang="ts" setup>
import StarRating from './StarRating.vue'

withDefaults(
  defineProps<{
    title?: string
    location?: string
    /** Turns the location line into a link, e.g. a ship's cruise line. */
    locationHref?: string
    rating?: number
  }>(),
  {
    title: '',
    location: '',
    locationHref: '',
    rating: 0,
  },
)
</script>

<template>
  <header
    class="flex w-full flex-col items-center gap-sp-m text-center text-primary scr-768:gap-sp-ml scr-1024:mb-sp-l"
  >
    <!-- Figma ship profile: Caption 1 location over a Display 4 title
         (Display 3 from 1024px). -->
    <div class="flex w-full flex-col items-center gap-sp-m scr-1024:gap-sp-xl">
      <p v-if="location && locationHref" class="m-0 type-caption-1">
        <a
          class="text-inherit underline underline-offset-4 hover:no-underline [&:not(:has(>*)):hover]:decoration-1"
          :href="locationHref"
          v-html="location"
        />
      </p>
      <p v-else-if="location" class="m-0 type-caption-1" v-html="location" />
      <h1
        class="m-0 w-full type-display-4 scr-1024:type-display-3"
        v-html="title"
      />
    </div>
    <StarRating v-if="rating" :rating="rating" />
  </header>
</template>
