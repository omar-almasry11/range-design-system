<template>
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M7.09473 4.80005V19.0945" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M4 14.4128C4 15.7747 5.38531 16.8784 7.09469 16.8784C8.80407 16.8784 10.1894 15.7747 10.1894 14.4128C10.1894 13.0508 8.80407 11.9471 7.09469 11.9471C5.38531 11.9471 4 10.8434 4 9.4815C4 8.11959 5.38531 7.01587 7.09469 7.01587C8.80407 7.01587 10.1894 8.11959 10.1894 9.4815" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17.0947 4.80005V19.0945" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14 14.4128C14 15.7747 15.3853 16.8784 17.0947 16.8784C18.8041 16.8784 20.1894 15.7747 20.1894 14.4128C20.1894 13.0508 18.8041 11.9471 17.0947 11.9471C15.3853 11.9471 14 10.8434 14 9.4815C14 8.11959 15.3853 7.01587 17.0947 7.01587C18.8041 7.01587 20.1894 8.11959 20.1894 9.4815" stroke="#020617" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
</template>
<script lang="ts" setup>
import { DynamicIconI } from '../DynamicIconsInterfaces'

defineProps<{
  data: DynamicIconI
}>()
</script>
