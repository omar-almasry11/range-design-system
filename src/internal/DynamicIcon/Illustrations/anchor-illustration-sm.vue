<template>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.6104 5.95999V21.16" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
            stroke-linejoin="round" />
        <path d="M8.2998 9.26999H14.9098" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
            stroke-linejoin="round" />
        <path
            d="M11.6099 5.96C12.7034 5.96 13.5899 5.07352 13.5899 3.98C13.5899 2.88648 12.7034 2 11.6099 2C10.5164 2 9.62988 2.88648 9.62988 3.98C9.62988 5.07352 10.5164 5.96 11.6099 5.96Z"
            stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M11.61 21.16C7.96 21.16 5 18.2 5 14.55H6.78" stroke="#020617" stroke-width="1.5" stroke-linecap="round"
            stroke-linejoin="round" />
        <path d="M11.5996 21.16C15.2496 21.16 18.2096 18.2 18.2096 14.55H16.4296" stroke="#020617" stroke-width="1.5"
            stroke-linecap="round" stroke-linejoin="round" />
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
    data: DynamicIconI
}>()
</script>