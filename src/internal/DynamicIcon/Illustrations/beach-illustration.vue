<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="75" height="75" viewBox="0 0 75 75" fill="none">
        <path d="M57.23 36.37C57.23 27.19 48.61 19.75 37.99 19.75C27.37 19.75 18.75 27.19 18.75 36.37V36.54L33.86 53.19C35.7 55.21 40.28 55.21 42.12 53.19L57.23 36.54V36.37Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M44.93 50.02C44.93 46.97 41.82 44.5 37.99 44.5C34.16 44.5 31.05 46.97 31.05 50.02" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M24.98 24.24L33.84 45.29" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M50.9999 24.24L42.1399 45.29" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M37.99 19.92V44.44" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M26.8599 45.61L25.5499 48.54L24.2399 51.47C23.7899 52.48 24.7399 53.55 25.9599 53.39L29.4899 52.93L33.0199 52.47" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M49.11 45.61L50.4199 48.54L51.7299 51.47C52.1799 52.48 51.2299 53.55 50.0099 53.39L46.4799 52.93L42.95 52.47" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
