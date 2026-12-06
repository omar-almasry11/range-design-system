<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="75" height="75" viewBox="0 0 75 75" fill="none">
        <path d="M27.8438 56.5H50.6562" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M34.6875 56.5C47.2344 50.7969 36.5125 41.9 41.5312 33.6875" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M33.5469 32.3188C36.0563 34.1438 37.6531 37.3375 38.7938 40.7594C34.2313 41.6719 30.8094 41.6719 27.8438 40.075C25.1062 38.7063 22.5969 35.7407 21 30.4938C27.3875 29.3532 31.0375 30.4938 33.5469 32.3188Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M44.0403 24.5625C42.301 27.2807 41.4261 30.4622 41.5309 33.6875C45.8653 33.4594 49.059 32.3188 51.3403 30.4938C53.6215 28.2125 54.9903 25.2469 55.2184 20C49.059 20.2281 46.0934 22.2812 44.0403 24.5625Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>

</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
