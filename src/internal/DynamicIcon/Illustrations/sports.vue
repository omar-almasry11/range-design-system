<template>
    <svg width="75" height="75" viewBox="0 0 75 75" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50.1689 58.6149C54.8335 58.6149 58.6149 54.8335 58.6149 50.1689C58.6149 45.5043 54.8335 41.723 50.1689 41.723C45.5044 41.723 41.723 45.5043 41.723 50.1689C41.723 54.8335 45.5044 58.6149 50.1689 58.6149Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M20.6081 29.054L41.723 50.1689" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M56.0811 44.2568C60.0929 37.0777 59.0372 27.9983 53.125 21.875C45.7348 14.4848 33.9105 14.4848 26.7314 21.875C16.8074 31.799 15.9628 36.4443 23.7753 45.3125L17.652 51.4358C15.9628 53.125 15.9628 55.6588 17.652 57.348C19.3412 59.0372 21.875 59.0372 23.5642 57.348L29.6875 51.2247C35.1774 56.0811 39.1892 57.5591 43.6233 55.6588" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>



</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
