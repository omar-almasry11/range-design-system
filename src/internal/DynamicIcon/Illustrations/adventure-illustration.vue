<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="75" height="75" viewBox="0 0 75 75" fill="none">
        <path d="M41.95 46.81L30.92 54.51L18.75 46.34V17.75L30.92 25.92L43.09 17.75L55.26 25.92V35.35" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M30.9199 54.5099V25.9199" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M43.0898 34.93V17.75" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M48.9601 44.7199C50.8323 44.7199 52.3501 43.1932 52.3501 41.3099C52.3501 39.4266 50.8323 37.8999 48.9601 37.8999C47.0878 37.8999 45.5701 39.4266 45.5701 41.3099C45.5701 43.1932 47.0878 44.7199 48.9601 44.7199Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M57.42 41.31C57.42 44.65 53.15 50.98 50.68 54.37C49.83 55.54 48.08 55.54 47.23 54.37C44.75 50.98 40.49 44.65 40.49 41.31C40.49 36.6 44.28 32.78 48.96 32.78C53.64 32.78 57.43 36.6 57.43 41.31H57.42Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
