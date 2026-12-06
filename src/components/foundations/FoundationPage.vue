<script setup lang="ts">
/**
 * The shared shell of a Foundations page in Storybook: a light documentation
 * page on the `--docs-*` values in .storybook/preview.css, matching the
 * Storybook chrome and the written pages under Getting Started. The token
 * examples inside it are drawn with the real utilities.
 *
 * Documentation only: not a site component.
 */
defineProps<{
  title: string
}>()
</script>

<template>
  <div class="foundation-page">
    <div class="foundation-shell">
      <header class="foundation-header">
        <h1 class="foundation-title">{{ title }}</h1>
        <p class="foundation-lead"><slot name="lead" /></p>
      </header>
      <slot />
    </div>
  </div>
</template>
