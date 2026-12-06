<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M14.6465 14.7437H16.9998C16.9998 8.50936 15.6721 3.56445 14.6465 3.56445V20.6248" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M9.35352 3.56445V20.6248" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11.7066 3.56445V7.68379C11.7066 8.98173 10.6512 10.0371 9.3533 10.0371C8.05537 10.0371 7 8.98173 7 7.68379V3.56445" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
