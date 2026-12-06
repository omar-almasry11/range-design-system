<template>
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M24.9998 45.8333C36.5058 45.8333 45.8332 36.5059 45.8332 25C45.8332 13.494 36.5058 4.16663 24.9998 4.16663C13.4939 4.16663 4.1665 13.494 4.1665 25C4.1665 36.5059 13.4939 45.8333 24.9998 45.8333Z"
            fill="white" />
        <path d="M16.6665 25H33.3332H16.6665Z" fill="white" />
        <path d="M24.9998 33.3333L33.3332 25L24.9998 16.6666" fill="white" />
        <path
            d="M16.6665 25H33.3332M33.3332 25L24.9998 33.3333M33.3332 25L24.9998 16.6666M45.8332 25C45.8332 36.5059 36.5058 45.8333 24.9998 45.8333C13.4939 45.8333 4.1665 36.5059 4.1665 25C4.1665 13.494 13.4939 4.16663 24.9998 4.16663C36.5058 4.16663 45.8332 13.494 45.8332 25Z"
            stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
    data: DynamicIconI
}>()
</script>
