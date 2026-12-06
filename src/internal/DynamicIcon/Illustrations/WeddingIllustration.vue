<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="37" height="37" viewBox="0 0 37 37" fill="none">
    <path d="M16.2899 14.0896L14.2228 11.3368L15.9445 8.75671H21.0999L22.8167 11.3368L20.7496 14.0896C20.4289 14.5188 19.9208 14.7754 19.3831 14.7754H17.6564C17.1187 14.7754 16.6105 14.5238 16.2899 14.0896Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14.2228 11.3368H22.8167" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21.5093 14.0353C24.05 15.1749 25.8211 17.7303 25.8211 20.6953C25.8211 24.7258 22.5552 27.9917 18.5247 27.9917C14.4941 27.9917 11.2233 24.7307 11.2233 20.7002C11.2233 17.7353 12.9944 15.1798 15.5351 14.0402" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
