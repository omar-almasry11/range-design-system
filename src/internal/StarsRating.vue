<template>
    <div class="flex gap-1 items-center justify-center">
        <dynamic-icon v-for="n in Math.floor(stars)" :key="n" class="w-3 h-3 text-black"
            :data="{ iconName: 'hotel-black-stars' }"></dynamic-icon>
         <dynamic-icon v-if="stars % 1 > 0" :key="half" class="w-3 h-3 text-black"
            :data="{ iconName: 'hotel-half-black-star' }"></dynamic-icon>
    </div>
</template>
<script lang="ts" setup>
import DynamicIcon from './DynamicIcon/DynamicIcon.vue';
defineProps<{
    stars: number
}>()
</script>