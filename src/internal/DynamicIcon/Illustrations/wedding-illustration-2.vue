<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="75" height="75" viewBox="0 0 75 75" fill="none">
        <path d="M33.0201 28.56L28.8301 22.98L32.3201 17.75H42.7701L46.2501 22.98L42.0601 28.56C41.4101 29.43 40.3801 29.95 39.2901 29.95H35.7901C34.7001 29.95 33.6701 29.44 33.0201 28.56Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28.8301 22.98H46.2501" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M43.6 28.45C48.75 30.76 52.34 35.94 52.34 41.95C52.34 50.12 45.72 56.74 37.55 56.74C29.38 56.74 22.75 50.13 22.75 41.96C22.75 35.95 26.34 30.77 31.49 28.46" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
