<template>
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M25.0002 4.16671C13.4942 4.16671 4.16683 13.4941 4.16683 25C4.16683 36.506 13.4942 45.8334 25.0002 45.8334C36.5061 45.8334 45.8335 36.506 45.8335 25C45.8335 13.4941 36.5061 4.16671 25.0002 4.16671Z"
            fill="white" />
        <path d="M33.3335 25L16.6668 25L33.3335 25Z" fill="white" />
        <path d="M25.0002 16.6667L16.6668 25L25.0002 33.3334" fill="white" />
        <path
            d="M33.3335 25L16.6668 25M16.6668 25L25.0002 16.6667M16.6668 25L25.0002 33.3334M4.16683 25C4.16683 13.4941 13.4942 4.16671 25.0002 4.16671C36.5061 4.16671 45.8335 13.4941 45.8335 25C45.8335 36.506 36.5061 45.8334 25.0002 45.8334C13.4942 45.8334 4.16683 36.506 4.16683 25Z"
            stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
    data: DynamicIconI
}>()
</script>
