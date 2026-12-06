<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.6 5.82c-1.11-1.03-1.72-2.42-1.72-3.82h-3.15v14.68c0 1.5-1.22 2.72-2.72 2.72a2.72 2.72 0 0 1-2.72-2.72 2.72 2.72 0 0 1 2.72-2.72c.28 0 .55.04.8.12v-3.2a5.9 5.9 0 0 0-.8-.05A5.87 5.87 0 0 0 3.15 16.7 5.87 5.87 0 0 0 9.01 22.55 5.87 5.87 0 0 0 14.87 16.7V9.02a8.1 8.1 0 0 0 4.73 1.51V7.39a4.85 4.85 0 0 1-2.99-1.57z" />
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
