<template>
  <svg width="75" height="76" viewBox="0 0 75 76" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M40.7009 31.6226H34.7009C33.4638 31.6226 32.4609 32.6254 32.4609 33.8626V41.3526C32.4609 42.5897 33.4638 43.5926 34.7009 43.5926H40.7009C41.9381 43.5926 42.9409 42.5897 42.9409 41.3526V33.8626C42.9409 32.6254 41.9381 31.6226 40.7009 31.6226Z"
      stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    <path
      d="M31.73 32.9625L17.99 28.6225C16.78 28.2225 15 28.8225 15 30.1225V45.0925C15 46.3925 16.78 46.9925 17.99 46.5925L31.72 42.2525"
      stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M27.9688 37.6025H32.4587" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
      stroke-linejoin="round" />
    <path
      d="M43.6719 32.9625L57.4119 28.6225C58.6219 28.2225 60.4019 28.8225 60.4019 30.1225V45.0925C60.4019 46.3925 58.6219 46.9925 57.4119 46.5925L43.6819 42.2525"
      stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M47.4275 37.6025H42.9375" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
      stroke-linejoin="round" />
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
