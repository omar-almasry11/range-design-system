<template>
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.6711 20.6022H23.2495C23.2495 13.7717 21.7948 8.35391 20.6711 8.35391V27.0457" stroke="#020617" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14.8711 8.35391V27.0457" stroke="#020617" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17.4494 8.35391V12.8672C17.4494 14.2892 16.2931 15.4455 14.8711 15.4455C13.449 15.4455 12.2927 14.2892 12.2927 12.8672V8.35391" stroke="#020617" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>



</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
