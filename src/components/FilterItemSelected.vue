<template>
  <div
    class="inline-flex items-center gap-sp-xs rounded-brd-round border border-neutral-400 px-sp-sm py-sp-xs font-secondary text-sm leading-[inherit] text-primary transition-colors duration-fast hover:border-primary"
  >
    <!-- No Figma text style (font-secondary text-sm on the root): Figma has
         no selected-filter chips (refactor-issues S2). -->
    <span class="leading-none">{{ label }}</span>
    <!-- A round icon button: no border or padding, the X on a 1.5px stroke. -->
    <button
      type="button"
      class="flex size-[18px] cursor-pointer items-center justify-center rounded-brd-round border-none bg-neutral-200 p-0 text-primary transition-colors duration-fast hover:border-transparent hover:bg-primary hover:text-white"
      :aria-label="`Remove ${label} filter`"
      @click="emits('remove', removedItem)"
    >
      <X class="stroke-[1.5px]" width="12px" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'

const emits = defineEmits(['remove'])

withDefaults(
  defineProps<{
    label: string
    removedItem?: object
  }>(),
  {
    label: 'Filter',
  },
)
</script>
