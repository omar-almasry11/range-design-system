<template>
    <svg width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32.5391 41.0077H37.5391" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
            stroke-linejoin="round" />
        <path d="M32.5391 48.0077H44.5391" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
            stroke-linejoin="round" />
        <path d="M32.5391 54.0077H44.5391" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
            stroke-linejoin="round" />
        <path
            d="M25.4564 63.2457H50.6217C51.6763 63.2457 52.5391 62.4776 52.5391 61.5388V28.9856C52.5391 28.0346 51.6763 27.2787 50.6217 27.2787H47.1705C46.3556 27.2787 45.6605 27.7542 45.361 28.437C44.9415 29.388 44.2345 30.217 43.3118 30.8632C41.5023 32.119 39.0577 32.436 36.8048 31.6557C35.2349 31.1071 33.9527 29.9732 33.3176 28.5833C32.4068 26.5716 32.7424 24.377 34.1444 22.7432C35.3428 21.3533 37.1523 20.5242 39.1056 20.4755H50.6097C51.6643 20.4755 52.5271 19.6952 52.5271 18.7564V15.4645C52.5271 14.5135 51.6643 13.7576 50.6097 13.7576H25.4564C24.4019 13.7576 23.5391 14.5257 23.5391 15.4645V61.551C23.5391 62.502 24.4019 63.2579 25.4564 63.2579V63.2457Z"
            stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
    data: DynamicIconI
}>()
</script>
