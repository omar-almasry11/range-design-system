<script lang="ts" setup>
import { SquareArrowOutUpRight } from 'lucide-vue-next'

const ICON = {
  text: 'size-[0.9em] align-[-0.05em]',
  heading: 'size-[0.6em] align-[0.05em]',
}

withDefaults(
  defineProps<{
    /**
     * `text` for body-size links (0.9em). `heading` for large display
     * headings (0.6em), where a proportional icon would look too heavy.
     */
    size?: 'text' | 'heading'
  }>(),
  {
    size: 'text',
  },
)
</script>

<!--
  Goes last inside a link with target="_blank": the icon shows sighted users
  the link opens a new tab, the hidden text tells screen readers. The icon is
  sized in em so it scales with the link text, and sits outside the underline.
-->
<template>
  <span class="ml-[0.3em] inline-block align-baseline no-underline">
    <SquareArrowOutUpRight
      class="inline-block"
      :class="ICON[size]"
      :stroke-width="1.5"
      aria-hidden="true"
    />
    <span class="sr-only"> (opens in a new tab)</span>
  </span>
</template>
