<script lang="ts" setup>
export interface PhotoGridItem {
  id: string
  url: string
  alt?: string
}

/**
 * A row of square photos (the Instagram feed): two to a row on mobile, six
 * across from 1024px. Shows a loading line or an error message instead
 * while those apply.
 */
withDefaults(
  defineProps<{
    photos?: PhotoGridItem[]
    loading?: boolean
    error?: string
  }>(),
  {
    photos: () => [],
    loading: false,
    error: '',
  },
)
</script>

<template>
  <p v-if="loading" class="m-0 type-button leading-body text-primary">
    Loading…
  </p>
  <p v-else-if="error" class="m-0 type-button leading-body text-primary">
    {{ error }}
  </p>
  <ul
    v-else-if="photos.length"
    class="m-0 grid w-full list-none grid-cols-2 gap-sp-m p-0 scr-1024:grid-cols-6 scr-1024:gap-sp-l"
  >
    <li
      v-for="photo in photos"
      :key="photo.id"
      class="aspect-square overflow-hidden"
    >
      <img
        class="size-full object-cover object-center"
        :src="photo.url"
        :alt="photo.alt ?? ''"
        loading="lazy"
      />
    </li>
  </ul>
</template>
