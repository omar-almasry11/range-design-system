<template>
    <svg width="75" height="75" viewBox="0 0 75 75" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M54 56.25C54 52.0065 52.3143 47.9369 49.3137 44.9363C46.3131 41.9357 42.2435 40.25 38 40.25C33.7565 40.25 29.6869 41.9357 26.6863 44.9363C23.6857 47.9369 22 52.0065 22 56.25" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M38 40.25C43.5228 40.25 48 35.7728 48 30.25C48 24.7272 43.5228 20.25 38 20.25C32.4772 20.25 28 24.7272 28 30.25C28 35.7728 32.4772 40.25 38 40.25Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>



</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
