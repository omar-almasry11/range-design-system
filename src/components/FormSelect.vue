<template>
  <div class="flex w-full flex-col gap-sp-s">
    <label
      v-if="label"
      :for="selectId"
      class="block type-button"
      :class="LABEL[variant]"
    >
      {{ label }}
    </label>

    <!-- A chevron on a bare select, with no native appearance. `border-none`
         and `p-0!` are what the site's global `select` rule resolved to: they
         cancel the underline and the padding written beside them, so the
         look stays as it is on the site. -->
    <select
      :id="selectId"
      class="m-0 block h-[38px] w-full cursor-pointer appearance-none rounded-none border-0 border-b-2 border-none bg-transparent bg-size-[1.5em_1.5em] bg-[position:right_var(--spacing-sp-2xs)_center] bg-no-repeat p-0! pr-sp-ml pb-sp-sm type-button shadow-none [print-color-adjust:exact] focus:shadow-none focus:ring-0 focus:outline-hidden"
      :class="controlClass"
      :name="name || selectId"
      :value="modelValue"
      :disabled="disabled"
      :required="required"
      :aria-label="label ? undefined : placeholder || undefined"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? errorId : undefined"
      @change="onChange"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>

    <p
      v-if="error"
      :id="errorId"
      class="m-0 type-subtitle-4"
      :class="ERROR[variant]"
      role="alert"
    >
      {{ error }}
    </p>
  </div>
</template>

<script lang="ts">
// Module scope: shared by every instance, so generated ids stay unique.
let uid = 0
</script>

<script lang="ts" setup>
import { computed } from 'vue'

export interface FormSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export type FormSelectVariant = 'default' | 'inverted'

const props = withDefaults(
  defineProps<{
    options: FormSelectOption[]
    modelValue?: string
    /** First, empty-valued option (e.g. "Select a destination"). */
    placeholder?: string
    label?: string
    error?: string
    /** `inverted` = white underline/text for dark backgrounds. */
    variant?: FormSelectVariant
    id?: string
    name?: string
    disabled?: boolean
    required?: boolean
  }>(),
  {
    modelValue: '',
    placeholder: '',
    label: '',
    error: '',
    variant: 'default',
    id: undefined,
    name: undefined,
    disabled: false,
    required: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  /**
   * Fires with the newly selected option. Use it for side effects such as
   * navigating (the old RedirectDropdown's `router.visit`).
   */
  change: [value: string, option: FormSelectOption | undefined]
}>()

const fallbackId = `ds-select-${++uid}`
const selectId = computed(() => props.id || fallbackId)
const errorId = computed(() => `${selectId.value}-error`)

const LABEL: Record<FormSelectVariant, string> = {
  default: 'text-neutral-600',
  inverted: 'border-white text-white',
}

const ERROR: Record<FormSelectVariant, string> = {
  default: 'text-error',
  inverted: 'text-warning',
}

// The chevron is an inline SVG (10 × 6), in the ink of each variant.
const CHEVRON: Record<FormSelectVariant, string> = {
  default:
    'bg-[url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2710%27%20height=%276%27%20viewBox=%270%200%2010%206%27%20fill=%27none%27%3E%3Cpath%20d=%27M1%201L5%205L9%201%27%20stroke=%27%23020617%27%20stroke-width=%271.2%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27/%3E%3C/svg%3E)]',
  inverted:
    'bg-[url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2710%27%20height=%276%27%20viewBox=%270%200%2010%206%27%20fill=%27none%27%3E%3Cpath%20d=%27M1%201L5%205L9%201%27%20stroke=%27%23ffffff%27%20stroke-width=%271.2%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27/%3E%3C/svg%3E)]',
}

// Inverted stays white throughout: its placeholder and error states keep
// the white text and underline. Its options are drawn on the native (light)
// list, so they stay in primary ink.
const controlClass = computed(() => {
  if (props.variant === 'inverted') {
    return [CHEVRON.inverted, 'border-white text-white [&_option]:text-primary']
  }
  return [
    CHEVRON.default,
    props.error ? 'border-error' : 'border-primary',
    props.modelValue ? 'text-primary' : 'text-neutral-500',
  ]
})

const onChange = (event: Event) => {
  const value = (event.target as HTMLSelectElement).value
  emit('update:modelValue', value)
  emit(
    'change',
    value,
    props.options.find((option) => option.value === value),
  )
}
</script>
