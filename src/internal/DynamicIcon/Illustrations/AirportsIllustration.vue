<template>
  <svg
    width="75"
    height="75"
    viewBox="0 0 75 75"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g id="airports">
      <path
        d="M60.1034 31.8125C63.3564 31.8125 66 33.4497 66 36.6562C66 39.8628 63.3564 41.5 60.1034 41.5H49.2931L30.6207 57H20.7931L36.5172 41.5H15.8793L9 26H17.8448L23.7414 31.8125H60.1034Z"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        stroke-width="0"
        d="M45.9697 32.0303L46.5 32.5607L47.5607 31.5L47.0303 30.9697L45.9697 32.0303ZM33 18L33.5303 17.4697C33.3897 17.329 33.1989 17.25 33 17.25V18ZM23 18V17.25C22.6967 17.25 22.4232 17.4327 22.3071 17.713C22.191 17.9932 22.2552 18.3158 22.4697 18.5303L23 18ZM47.0303 30.9697L33.5303 17.4697L32.4697 18.5303L45.9697 32.0303L47.0303 30.9697ZM33 17.25H23V18.75H33V17.25ZM22.4697 18.5303L36.4697 32.5303L37.5303 31.4697L23.5303 17.4697L22.4697 18.5303Z"
        :fill="data.iconColor"
      />
    </g>
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces';

defineProps<{
    data: DynamicIconI
}>()
</script>
