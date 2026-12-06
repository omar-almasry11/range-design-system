<template>
  <svg
    width="76"
    height="75"
    viewBox="0 0 76 75"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g id="power source">
      <path
        id="Vector"
        d="M24.5 25.2168H51.7244"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_2"
        d="M49.0021 25.2168V36.8687C49.0021 39.7704 46.5504 42.1473 43.5573 42.1473H32.6675C29.6744 42.1473 27.2227 39.7704 27.2227 36.8687V25.2168"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_3"
        d="M42.1961 42.1475H34.0288V48.0859H42.1961V42.1475Z"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_4"
        d="M38.1123 48.0859V57.5"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_5"
        d="M31.3062 25.217V14"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_6"
        d="M44.9185 25.217V14"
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
