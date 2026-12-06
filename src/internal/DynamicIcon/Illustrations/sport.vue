<template>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M18 22C20.2091 22 22 20.2091 22 18C22 15.7909 20.2091 14 18 14C15.7909 14 14 15.7909 14 18C14 20.2091 15.7909 22 18 22Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M4 8L14 18" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20.8 15.2001C22.7 11.8001 22.2 7.5001 19.4 4.6001C15.9 1.1001 10.3 1.1001 6.9 4.6001C2.2 9.3001 1.8 11.5001 5.5 15.7001L2.6 18.6001C1.8 19.4001 1.8 20.6001 2.6 21.4001C3.4 22.2001 4.6 22.2001 5.4 21.4001L8.3 18.5001C10.9 20.8001 12.8 21.5001 14.9 20.6001" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
