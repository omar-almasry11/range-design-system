<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.9998 20.3334C16.6022 20.3334 20.3332 16.6025 20.3332 12.0001C20.3332 7.39771 16.6022 3.66675 11.9998 3.66675C7.39746 3.66675 3.6665 7.39771 3.6665 12.0001C3.6665 16.6025 7.39746 20.3334 11.9998 20.3334Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M11.9998 3.66675C9.86003 5.91354 8.6665 8.89736 8.6665 12.0001C8.6665 15.1028 9.86003 18.0866 11.9998 20.3334C14.1396 18.0866 15.3332 15.1028 15.3332 12.0001C15.3332 8.89736 14.1396 5.91354 11.9998 3.66675Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M3.6665 12H20.3332" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
