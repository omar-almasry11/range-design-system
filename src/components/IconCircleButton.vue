<script lang="ts" setup>
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Accessible name — the button shows only an icon. */
    label: string
    /** When set, renders as an `<a>` instead of a `<button>`. */
    href?: string
    /** Opens `href` in a new tab (adds `target`/`rel` and says so to screen readers). */
    newTab?: boolean
    /** For dark backgrounds: dark circle with a white icon, white on hover. */
    inverted?: boolean
  }>(),
  {
    href: undefined,
    newTab: false,
    inverted: false,
  },
)

defineEmits<{
  click: [event: MouseEvent]
}>()

/*
 * The 48px icon circle from the style guide. The icon's colour follows the
 * element's `color` (currentColor), also on the path: some illustrations
 * hard-code a stroke colour there.
 */
const TONE = {
  default: 'bg-neutral-200 text-primary hover:bg-primary hover:text-white',
  inverted: 'bg-primary text-white hover:bg-white hover:text-primary',
}

// As a <button>, the icon is drawn with a 1.5px stroke (an icon that sets its
// own stroke width keeps it).
const BUTTON_ICON = '[:where(&)_svg]:stroke-[1.5px]'

const elementAttrs = computed(() => {
  if (!props.href) return { type: 'button' }
  return props.newTab
    ? { href: props.href, target: '_blank', rel: 'noopener noreferrer' }
    : { href: props.href }
})

const accessibleName = computed(() =>
  props.href && props.newTab
    ? `${props.label} (opens in a new tab)`
    : props.label,
)
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    v-bind="elementAttrs"
    class="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-brd-round border-none p-sp-s [&_svg]:size-6 [&_svg]:fill-none [&_svg]:stroke-current [&_svg_path]:stroke-current"
    :class="[inverted ? TONE.inverted : TONE.default, href ? '' : BUTTON_ICON]"
    :aria-label="accessibleName"
    @click="$emit('click', $event)"
  >
    <slot />
  </component>
</template>
