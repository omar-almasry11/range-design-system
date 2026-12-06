<script lang="ts" setup>
withDefaults(
  defineProps<{
    /** The page's h1. */
    title?: string
    /** Optional standfirst under the title. */
    subtitle?: string
  }>(),
  {
    title: '',
    subtitle: '',
  },
)
</script>

<template>
  <header
    v-if="title"
    class="flex w-full flex-col items-start gap-sp-l text-primary"
  >
    <!-- The same title and standfirst type as the Stories and Offers landing
         pages: the shared type-subtitle-1 / type-subtitle-3 classes (Gibson
         Light, line-height 1), so a change there reaches every page. 32px
         between title and standfirst, as on Offers. -->
    <h1 class="m-0 type-subtitle-1">{{ title }}</h1>
    <!-- Offers and Stories have one-line standfirsts. A longer one keeps the
         same type but gets room between lines on smaller screens, where it
         wraps; from 1240px up it fits on one line and matches them exactly. -->
    <p
      v-if="subtitle"
      class="m-0 type-subtitle-3 leading-body text-pretty scr-1240:leading-none"
    >
      {{ subtitle.trim() }}
    </p>
  </header>
</template>
