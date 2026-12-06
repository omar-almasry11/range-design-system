<template>
   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M3.99967 16V13.62C3.99967 11.5 2.96967 10.5 2.99967 8C3.02967 5.28 4.48967 2 7.49967 2C9.36967 2 9.99967 3.8 9.99967 5.5C9.99967 8.61 7.99967 11.16 7.99967 14.18V16C7.99967 16.5304 7.78895 17.0391 7.41388 17.4142C7.03881 17.7893 6.5301 18 5.99967 18C5.46923 18 4.96053 17.7893 4.58545 17.4142C4.21038 17.0391 3.99967 16.5304 3.99967 16Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 20V17.62C20 15.5 21.03 14.5 21 12C20.97 9.28 19.51 6 16.5 6C14.63 6 14 7.8 14 9.5C14 12.61 16 15.16 16 18.18V20C16 20.5304 16.2107 21.0391 16.5858 21.4142C16.9609 21.7893 17.4696 22 18 22C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20Z" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M16 17H20" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M4 13H8" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
