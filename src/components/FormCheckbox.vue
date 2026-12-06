<template>
  <div class="flex items-center gap-sp-m">
    <!-- Drawn by hand (no native appearance): a 16px box that fills with
         primary ink and a white tick when checked. -->
    <input
      :id="checkboxId"
      v-model="proxyChecked"
      type="checkbox"
      class="m-0 inline-block size-4 shrink-0 appearance-none rounded-brd-xs border border-solid border-neutral-300 bg-transparent bg-size-[100%_100%] bg-center bg-no-repeat bg-origin-border p-0 align-middle font-secondary leading-tight text-primary select-none [print-color-adjust:exact] checked:border-transparent checked:bg-primary checked:bg-[url(data:image/svg+xml,%3Csvg%20viewBox=%270%200%2016%2016%27%20fill=%27white%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cpath%20d=%27M12.207%204.793a1%201%200%20010%201.414l-5%205a1%201%200%2001-1.414%200l-2-2a1%201%200%20011.414-1.414L6.5%209.086l4.293-4.293a1%201%200%20011.414%200z%27/%3E%3C/svg%3E)] focus:ring-0 focus:ring-[#2563eb] focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden disabled:pointer-events-none disabled:opacity-50"
      :name="name"
      :value="value"
      :disabled="disabled"
      :required="required"
    />
    <!-- Button Text, with body line height: consent labels wrap. -->
    <label :for="checkboxId" class="type-button leading-body text-primary">
      <slot>{{ label }}</slot>
    </label>
  </div>
</template>

<script lang="ts">
// Module scope: shared by every instance, so generated ids stay unique.
let uid = 0
</script>

<script lang="ts" setup>
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Visible label. Use the default slot instead for rich content (links). */
    label?: string
    /**
     * `boolean` for a single toggle. Pass an array (with `value`) to bind a
     * group of checkboxes to one list, as native `v-model` does.
     */
    modelValue?: boolean | unknown[]
    /** The value added to / removed from an array `modelValue`. */
    value?: unknown
    id?: string
    name?: string
    disabled?: boolean
    required?: boolean
  }>(),
  {
    label: '',
    modelValue: false,
    value: undefined,
    id: undefined,
    name: undefined,
    disabled: false,
    required: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean | unknown[]]
}>()

const fallbackId = `ds-checkbox-${++uid}`
const checkboxId = computed(() => props.id || fallbackId)

const proxyChecked = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})
</script>
