<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="75"
    height="76"
    viewBox="0 0 75 76"
    fill="none"
  >
    <path
      d="M36.2876 45.1531V61.6307"
      stroke="#020617"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M36.2876 26.5933V33.3321"
      stroke="#020617"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M52.9008 26.5934H19.6851V14.7725H52.9008L58.9419 20.6829L52.9008 26.5934Z"
      stroke="#020617"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M21.1954 45.1529H54.4111V33.332H21.1954L15.1543 39.2425L21.1954 45.1529Z"
      stroke="#020617"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
