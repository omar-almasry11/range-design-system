<template>
  <div
    class="mb-sp-m flex w-full items-center gap-sp-sm py-sp-sm transition-[border-color] duration-base ease-[ease]"
    :class="{ 'border-primary': isFocused }"
  >
    <Search
      class="shrink-0 transition-[color] duration-moderate ease-[ease]"
      :class="isFocused ? 'text-primary' : 'text-neutral-600'"
      :size="24"
      aria-hidden="true"
    />

    <input
      ref="inputRef"
      class="m-0 w-full min-w-0 flex-1 appearance-none rounded-none border-none bg-transparent p-0 type-button text-primary ring-0 outline-hidden placeholder:pb-sp-sm placeholder:text-neutral-600 placeholder:opacity-100"
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      :aria-label="placeholder"
      autocomplete="off"
      @input="
        $emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
      @focus="isFocused = true"
      @blur="isFocused = false"
    />

    <Transition
      enter-active-class="transition-opacity duration-fast"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-100"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <!-- A round icon button: no border or padding, the X on a 1.5px
           stroke. `!` on the transition: it has always out-ranked the Transition's
           own classes above (they used to lose to the scoped rule). -->
      <button
        v-if="modelValue"
        type="button"
        class="flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-brd-round border-none bg-neutral-200 p-0 text-primary transition-[background,color]! duration-fast! ease-[ease]! hover:bg-primary hover:text-white"
        :aria-label="`Clear ${placeholder}`"
        @click="clear"
      >
        <X class="stroke-[1.5px]" :size="14" aria-hidden="true" />
      </button>
    </Transition>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Search, X } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
  }>(),
  {
    placeholder: 'Search…',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const isFocused = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)

function clear() {
  emit('update:modelValue', '')
  inputRef.value?.focus()
}
</script>
