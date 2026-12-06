<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="75" height="76" viewBox="0 0 75 76" fill="none">
    <path d="M41.95 47.5229L30.92 55.2229L18.75 47.0529V18.4629L30.92 26.6329L43.09 18.4629L55.26 26.6329V36.0629" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30.9199 55.2228V26.6328" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M43.0898 35.6429V18.4629" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48.9603 45.4328C50.8326 45.4328 52.3503 43.9061 52.3503 42.0228C52.3503 40.1395 50.8326 38.6128 48.9603 38.6128C47.0881 38.6128 45.5703 40.1395 45.5703 42.0228C45.5703 43.9061 47.0881 45.4328 48.9603 45.4328Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M57.4202 42.0232C57.4202 45.3632 53.1502 51.6932 50.6802 55.0832C49.8302 56.2532 48.0802 56.2532 47.2302 55.0832C44.7502 51.6932 40.4902 45.3632 40.4902 42.0232C40.4902 37.3132 44.2802 33.4932 48.9602 33.4932C53.6402 33.4932 57.4302 37.3132 57.4302 42.0232H57.4202Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>