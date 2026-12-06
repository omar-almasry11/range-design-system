<template>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="75"
      height="76"
      viewBox="0 0 75 76"
      fill="none"
    >
      <path
        d="M43.7202 44.52H49.2502C49.2502 29.87 46.1302 18.25 43.7202 18.25V58.34"
        stroke="#020617"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M31.2798 18.25V58.34"
        stroke="#020617"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M36.81 18.25V27.93C36.81 30.98 34.33 33.46 31.28 33.46C28.23 33.46 25.75 30.98 25.75 27.93V18.25"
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
