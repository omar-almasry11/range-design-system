<script lang="ts" setup>
/**
 * An embedded document reader (a magazine issue's flip-book): a responsive
 * iframe, 60% as tall as it is wide and never under 326px.
 */
withDefaults(
  defineProps<{
    src?: string
    /** The iframe's accessible name. */
    title?: string
  }>(),
  {
    src: '',
    title: 'Document reader',
  },
)
</script>

<template>
  <div v-if="src" class="relative h-0 w-full pt-[max(60%,326px)]">
    <iframe
      class="absolute inset-0 h-full w-full border-0"
      :src="src"
      :title="title"
      allow="clipboard-write"
      sandbox="allow-top-navigation allow-top-navigation-by-user-activation allow-downloads allow-scripts allow-same-origin allow-popups allow-modals allow-popups-to-escape-sandbox allow-forms"
      allowfullscreen
    />
  </div>
</template>
