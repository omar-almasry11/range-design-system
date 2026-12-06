<template>
  <svg
    width="76"
    height="75"
    viewBox="0 0 76 75"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g id="currency">
      <path
        d="M38.1709 15V59.67"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_2"
        d="M28.5 45.0401C28.5 49.296 32.8291 52.7452 38.1709 52.7452C43.5127 52.7452 47.8418 49.296 47.8418 45.0401C47.8418 40.7841 43.5127 37.335 38.1709 37.335C32.8291 37.335 28.5 33.8859 28.5 29.6299C28.5 25.3739 32.8291 21.9248 38.1709 21.9248C43.5127 21.9248 47.8418 25.3739 47.8418 29.6299"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
