<template>
  <div class="flex w-full flex-col gap-sp-s">
    <label
      v-if="label"
      :for="inputId"
      class="block type-button"
      :class="SKIN[variant].label"
    >
      {{ label }}
    </label>

    <!-- The underline row. -->
    <div
      class="flex w-full items-center border-b-2 py-sp-2xs"
      :class="controlClass"
    >
      <!-- No margin or padding on the input itself: the row carries the
           spacing. The placeholder's bottom padding is the site's. -->
      <input
        :id="inputId"
        class="m-0 w-full appearance-none rounded-none border-none bg-transparent p-0 type-button placeholder:pb-sp-sm placeholder:text-neutral-500 placeholder:opacity-100 focus:outline-hidden focus-visible:ring-transparent"
        :class="SKIN[variant].input"
        :type="type"
        :name="name"
        :value="modelValue"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :required="required"
        :disabled="disabled"
        :aria-label="label ? undefined : placeholder || undefined"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error ? errorId : undefined"
        @input="onInput"
        @keydown.enter="onEnter"
      />

      <!-- A text button: transparent border and background in every
           state, the label in the variant's ink. -->
      <button
        v-if="buttonText"
        type="button"
        class="shrink-0 rounded-brd-xs border border-transparent bg-transparent px-sp-s py-sp-2xs text-center type-caption-2 uppercase hover:border-transparent hover:bg-transparent"
        :class="SKIN[variant].button"
        :disabled="disabled"
        @click="$emit('buttonClick')"
      >
        {{ buttonText }}
      </button>
    </div>

    <p
      v-if="error"
      :id="errorId"
      class="m-0 type-subtitle-4"
      :class="SKIN[variant].error"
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

export type FormTextFieldVariant = 'default' | 'inverted'

export type FormTextFieldType = 'text' | 'email' | 'tel' | 'search' | 'url'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    placeholder?: string
    /**
     * Visible label above the field. When omitted the placeholder doubles as
     * the accessible name (as every current site field is label-less).
     */
    label?: string
    /** Validation message under the field; also flags the input invalid. */
    error?: string
    /**
     * `default` is a black underline on light backgrounds; `inverted` a white
     * underline and white text for dark backgrounds such as the footer.
     */
    variant?: FormTextFieldVariant
    type?: FormTextFieldType
    /**
     * Renders an inline text button at the end of the underline (e.g. the
     * footer's "Sign up"). It emits `buttonClick`; Enter in the input does
     * the same.
     */
    buttonText?: string
    id?: string
    name?: string
    autocomplete?: string
    required?: boolean
    disabled?: boolean
  }>(),
  {
    modelValue: '',
    placeholder: '',
    label: '',
    error: '',
    variant: 'default',
    type: 'text',
    buttonText: '',
    id: undefined,
    name: undefined,
    autocomplete: undefined,
    required: false,
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  buttonClick: []
}>()

// Counter rather than Math.random(): stable across renders (Vue 3.4 has no
// useId()).
const fallbackId = `form-text-field-${++uid}`
const inputId = computed(() => props.id || fallbackId)
const errorId = computed(() => `${inputId.value}-error`)

const SKIN: Record<
  FormTextFieldVariant,
  { label: string; input: string; button: string; error: string }
> = {
  default: {
    label: 'text-neutral-600',
    input: 'text-primary',
    button: 'text-primary hover:text-primary',
    error: 'text-error',
  },
  inverted: {
    label: 'text-white',
    input: 'text-white',
    button: 'text-white hover:text-white',
    error: 'text-warning',
  },
}

// The inverted underline stays white, with or without an error.
const controlClass = computed(() => {
  if (props.variant === 'inverted') return 'border-white text-neutral-500'
  return props.error ? 'border-error' : 'border-primary'
})

const onInput = (event: Event) => {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}

const onEnter = () => {
  if (props.buttonText) emit('buttonClick')
}
</script>
