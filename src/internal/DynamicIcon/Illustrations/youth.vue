<template>
    <svg width="75" height="75" viewBox="0 0 75 75" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M37 25.5C38.1506 25.5 39.0833 24.5673 39.0833 23.4167C39.0833 22.2661 38.1506 21.3333 37 21.3333C35.8494 21.3333 34.9167 22.2661 34.9167 23.4167C34.9167 24.5673 35.8494 25.5 37 25.5Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M30.75 54.6667L37 42.1667L43.25 54.6667" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M24.5 29.6667L37 33.8333L49.5 29.6667" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M37 33.8333V42.1667" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>



</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
