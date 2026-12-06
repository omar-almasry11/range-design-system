<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="75" height="76" viewBox="0 0 75 76" fill="none">
    <path d="M22 60.7129H53M22 15.7129H53M48.5714 60.7129V51.3259C48.5712 50.1325 48.1044 48.9881 47.2739 48.1444L37.5 38.2129M37.5 38.2129L27.7261 48.1444C26.8956 48.9881 26.4288 50.1325 26.4286 51.3259V60.7129M37.5 38.2129L27.7261 28.2814C26.8956 27.4377 26.4288 26.2933 26.4286 25.0999V15.7129M37.5 38.2129L47.2739 28.2814C48.1044 27.4377 48.5712 26.2933 48.5714 25.0999V15.7129" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces';

defineProps<{
    data: DynamicIconI
}>()
</script>
