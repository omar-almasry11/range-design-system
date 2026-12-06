<script setup lang="ts">
/**
 * A token name, class or value that copies itself on click.
 *
 * Documentation only: not a site component.
 */
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps<{
  /** What lands on the clipboard. */
  value: string
  /** What the chip shows, when that differs from `value`. */
  label?: string
}>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value)
  } catch {
    // No clipboard permission (an embedded frame, an old browser): select and
    // copy through a throwaway field instead.
    const field = document.createElement('textarea')
    field.value = props.value
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    document.execCommand('copy')
    field.remove()
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 1600)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button
    type="button"
    class="ds-copy"
    :class="{ 'is-copied': copied }"
    :aria-label="`Copy ${value}`"
    @click="copy"
  >
    <code>{{ label ?? value }}</code>
    <svg
      class="ds-copy-icon"
      viewBox="0 0 16 16"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path v-if="copied" d="M3 8.5l3.2 3.2L13 4.8" />
      <template v-else>
        <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
        <path
          d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"
        />
      </template>
    </svg>
    <span class="ds-copy-status" role="status">{{
      copied ? 'Copied' : ''
    }}</span>
  </button>
</template>
