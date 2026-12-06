<script lang="ts" setup>
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    href?: string
    inverted?: boolean
    fullWidth?: boolean
    secondary?: boolean
    loadMore?: boolean
    large?: boolean
  }>(),
  {
    inverted: false,
    fullWidth: false,
    secondary: false,
    loadMore: false,
    large: false,
  },
)

defineEmits<{
  click: [event: MouseEvent]
}>()

const defaultClasses =
  'border-primary bg-primary text-white hover:border-primary! hover:bg-white! hover:text-primary!'

const invertedClasses =
  'border-white bg-white text-primary hover:border-white/90! hover:bg-white/90! hover:text-primary!'

const secondaryClasses =
  'border-primary bg-transparent text-primary hover:border-white! hover:bg-primary! hover:text-white!'

const secondaryInvertedClasses =
  'border-white bg-transparent text-white hover:border-white! hover:bg-white! hover:text-primary!'

const themeClasses = computed(() => {
  if (props.secondary && props.inverted) return secondaryInvertedClasses
  if (props.secondary) return secondaryClasses
  if (props.inverted) return invertedClasses
  return defaultClasses
})
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    v-bind="href ? { href } : { type: 'button' }"
    :class="[
      'inline-flex items-center justify-center whitespace-nowrap',
      large
        ? 'min-h-8 w-full rounded-brd-round border px-sp-ml py-sp-s scr-768:min-h-15 scr-768:w-auto scr-768:min-w-[222px] scr-768:px-sp-l'
        : 'min-h-8 w-full rounded-brd-round border px-sp-ml py-sp-s scr-576:w-auto',
      large
        ? 'type-button capitalize scr-768:text-xl'
        : 'type-button capitalize',
      'cursor-pointer transition-colors duration-moderate',
      'no-underline hover:no-underline',
      themeClasses,
      fullWidth ? 'scr-576:w-full' : '',
      loadMore ? 'max-scr-768:min-w-[90vw] scr-768:min-w-[432px]' : '',
      // As a <button>, an icon in the slot is drawn with a 1.5px stroke.
      href ? '' : '[:where(&)_svg]:stroke-[1.5px]',
    ]"
    @click="$emit('click', $event)"
  >
    <!-- Cap/alphabetic trim so padding sits on the glyph box, not the em box.
         Progressive: ignored where text-box is unsupported. -->
    <span class="[text-box:trim-both_cap_alphabetic]"><slot /></span>
  </component>
</template>
