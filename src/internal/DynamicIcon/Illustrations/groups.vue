<template>
    <svg width="75" height="75" viewBox="0 0 75 75" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44 56.25C44 52.0065 42.3143 47.9369 39.3137 44.9363C36.3131 41.9357 32.2435 40.25 28 40.25C23.7565 40.25 19.6869 41.9357 16.6863 44.9363C13.6857 47.9369 12 52.0065 12 56.25" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28 40.25C33.5228 40.25 38 35.7728 38 30.25C38 24.7272 33.5228 20.25 28 20.25C22.4772 20.25 18 24.7272 18 30.25C18 35.7728 22.4772 40.25 28 40.25Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M52 54.25C52 47.634 47.9551 41.4893 43.9101 38.5445C45.2397 37.5762 46.3029 36.3046 47.0056 34.8424C47.7084 33.3802 48.0289 31.7724 47.9389 30.1613C47.8489 28.5501 47.3512 26.9854 46.4897 25.6055C45.6283 24.2256 44.4297 23.0731 43 22.25" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M61.1667 54C61.1667 47.384 57.1217 41.2393 53.0768 38.2945C54.4064 37.3262 55.4696 36.0546 56.1723 34.5924C56.875 33.1302 57.1956 31.5224 57.1056 29.9113C57.0156 28.3001 56.5179 26.7354 55.6564 25.3555C54.7949 23.9756 53.5963 22.8231 52.1667 22" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>



</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
