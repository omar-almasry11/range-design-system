<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="75" height="76" viewBox="0 0 75 76" fill="none">
    <path d="M16.333 56.0461V38.7127C16.333 37.5635 16.7896 36.4613 17.6022 35.6486C18.4149 34.8359 19.5171 34.3794 20.6663 34.3794H55.333C56.4823 34.3794 57.5845 34.8359 58.3971 35.6486C59.2098 36.4613 59.6663 37.5635 59.6663 38.7127V56.0461" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20.667 34.3794V25.7127C20.667 24.5635 21.1235 23.4613 21.9362 22.6486C22.7489 21.8359 23.8511 21.3794 25.0003 21.3794H51.0003C52.1496 21.3794 53.2518 21.8359 54.0645 22.6486C54.8771 23.4613 55.3337 24.5635 55.3337 25.7127V34.3794" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38 21.3794V34.3794" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16.333 51.7129H59.6663" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>