<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M12.5 12.0618C13.9416 12.0618 15.1103 10.9551 15.1103 9.58996C15.1103 8.22482 13.9416 7.11816 12.5 7.11816C11.0584 7.11816 9.88968 8.22482 9.88968 9.58996C9.88968 10.9551 11.0584 12.0618 12.5 12.0618Z"
      stroke="#020617"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M20.1774 10.0203C20.1774 12.5434 17.1284 17.0767 14.869 20.0716C13.7174 21.6101 11.2826 21.6101 10.12 20.0716C7.87161 17.0767 4.82258 12.5434 4.82258 10.0203C4.82258 6.02033 8.25548 2.76904 12.5 2.76904C16.7445 2.76904 20.1774 6.02033 20.1774 10.0203Z"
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
