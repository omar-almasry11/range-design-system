<template>
  <svg
    width="75"
    height="75"
    viewBox="0 0 75 75"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g id="weather">
      <path
        id="Vector"
        d="M32.9879 46.1066C31.9744 46.1066 30.9608 46.3245 30.0253 46.7218L29.7394 46.85L29.6355 46.5552C28.4011 43.0434 25.0357 40.6851 21.2805 40.6851C16.3948 40.6851 12.4317 44.6198 12.4317 49.4646C12.4317 49.6441 12.4317 49.8107 12.4447 49.9901V50.2208L12.2238 50.2849C9.84598 50.913 8.26074 52.9893 8.26074 55.4245C8.26074 58.3724 10.6776 60.7563 13.6402 60.7563H33.0009C37.0809 60.7563 40.3943 57.4752 40.3943 53.4379C40.3943 49.4006 37.0809 46.1194 33.0009 46.1194"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_2"
        d="M48.4504 43.7608C53.4451 43.7608 57.4941 39.7497 57.4941 34.8018C57.4941 29.8539 53.4451 25.8428 48.4504 25.8428C43.4557 25.8428 39.4067 29.8539 39.4067 34.8018C39.4067 39.7497 43.4557 43.7608 48.4504 43.7608Z"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_3"
        d="M32.8712 34.8018H28.4663"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_4"
        d="M48.4507 19.3578V15"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_5"
        d="M64.0298 34.8018H68.4347"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_6"
        d="M48.4507 50.2344V54.6049"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_7"
        d="M37.4317 23.8813L33.7935 20.2798"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_8"
        d="M59.4697 23.8813L63.108 20.2798"
        :stroke="data.iconColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        id="Vector_9"
        d="M59.4697 45.709L63.108 49.3234"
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
