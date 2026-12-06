<template>
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25.9262 26.3043C25.9262 24.3258 25.1403 22.4284 23.7413 21.0294C22.3423 19.6304 20.4448 18.8444 18.4663 18.8444C16.4878 18.8444 14.5904 19.6304 13.1914 21.0294C11.7924 22.4284 11.0064 24.3258 11.0064 26.3043" stroke="#020617" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18.4663 18.8444C21.0413 18.8444 23.1288 16.757 23.1288 14.182C23.1288 11.607 21.0413 9.51953 18.4663 9.51953C15.8913 9.51953 13.8039 11.607 13.8039 14.182C13.8039 16.757 15.8913 18.8444 18.4663 18.8444Z" stroke="#020617" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>



</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
