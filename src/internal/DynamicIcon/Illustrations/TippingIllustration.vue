<template>
  <svg
    width="75"
    height="75"
    viewBox="0 0 75 75"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g id="tipping">
      <path
        id="Vector"
        d="M25.18 43.8501H11V60.3401H25.18V43.8501Z"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_2"
        d="M25.5898 58.45H64.0498C64.0498 54.55 54.9298 52.27 44.5998 52.27H31.2898"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_3"
        d="M25.1602 46.0801H31.3002C39.4902 46.0801 43.3202 50.9601 44.6102 52.2601"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_4"
        d="M19.4449 52.0901C19.4449 51.3404 18.8382 50.7451 18.0999 50.7451C17.3608 50.7451 16.7549 51.3511 16.7549 52.0901C16.7549 52.8398 17.3615 53.4351 18.0999 53.4351C18.8389 53.4351 19.4449 52.8292 19.4449 52.0901Z"
        fill="#020617"
        :stroke="data.iconColor"
        stroke-width="0.25"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_5"
        d="M54.6504 30.27V35.8"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_6"
        d="M34.9297 18.6899V24.2199"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_7"
        d="M48.3597 31.5602C47.3097 36.2702 51.4197 40.3802 56.1297 39.3302C58.4997 38.8002 60.4097 36.8902 60.9397 34.5202C61.9797 29.8102 57.8897 25.7202 53.1797 26.7502C50.8097 27.2702 48.8897 29.1902 48.3597 31.5602Z"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_8"
        d="M34.9305 27.9C38.4927 27.9 41.3805 25.0122 41.3805 21.45C41.3805 17.8878 38.4927 15 34.9305 15C31.3682 15 28.4805 17.8878 28.4805 21.45C28.4805 25.0122 31.3682 27.9 34.9305 27.9Z"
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
