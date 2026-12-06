<template>
  <article class="w-full relative" :class="fullClasses" >
    <slot></slot>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  classes?: string[],
  paddings?: string[]
}>(), {
  classes: () => ['max-w-sp-scr-1440'],
  paddings: () => ['p-sp-l', 'scr-320:px-sp-m', 'scr-1024:px-sp-4xl']
})

const fullClasses = computed(() => [...props.classes, ...props.paddings]);


</script>

<style scoped>
@reference "@css/design-system.css";

article {
  @apply border-t border-b border-primary;
}
</style>