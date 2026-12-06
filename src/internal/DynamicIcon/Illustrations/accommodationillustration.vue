<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="75" height="76" viewBox="0 0 75 76" fill="none">
    <path
      d="M41.4774 45.8171C41.4774 43.8596 40.9796 42.0217 40.1055 40.4122L45.3055 35.301H47.817V32.8323L48.4477 32.2124H50.9591V29.7438L51.5898 29.1239H54.1013V26.6553L55.3515 25.1545V21.1416C55.3515 20.7936 55.0638 20.5 54.6987 20.5H50.9591L35.4477 35.736C33.7549 34.8116 31.8187 34.2787 29.7387 34.2787C23.2553 34.2787 18 39.4444 18 45.8171C18 52.1899 23.2553 57.3556 29.7387 57.3556C36.2221 57.3556 41.4774 52.1899 41.4774 45.8171Z"
      stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    <path
      d="M27.2369 50.7761C28.4162 50.7761 29.3722 49.8364 29.3722 48.6773C29.3722 47.5181 28.4162 46.5784 27.2369 46.5784C26.0576 46.5784 25.1016 47.5181 25.1016 48.6773C25.1016 49.8364 26.0576 50.7761 27.2369 50.7761Z"
      stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
