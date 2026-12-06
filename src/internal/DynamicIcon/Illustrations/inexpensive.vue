<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12.0547 4.80005V19.0945" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M8.95996 14.4128C8.95996 15.7747 10.3453 16.8784 12.0547 16.8784C13.764 16.8784 15.1493 15.7747 15.1493 14.4128C15.1493 13.0508 13.764 11.9471 12.0547 11.9471C10.3453 11.9471 8.95996 10.8434 8.95996 9.4815C8.95996 8.11959 10.3453 7.01587 12.0547 7.01587C13.764 7.01587 15.1493 8.11959 15.1493 9.4815" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
