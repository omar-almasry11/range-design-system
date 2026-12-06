<template>
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.4619 11.9673C17.9984 11.9673 18.4333 11.5324 18.4333 10.996C18.4333 10.4595 17.9984 10.0246 17.4619 10.0246C16.9255 10.0246 16.4906 10.4595 16.4906 10.996C16.4906 11.5324 16.9255 11.9673 17.4619 11.9673Z" stroke="black" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14.548 25.5661L17.462 19.738L20.376 25.5661" stroke="black" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11.6339 13.91L17.462 15.8527L23.29 13.91" stroke="black" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17.462 15.8527V19.7381" stroke="black" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>



</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
