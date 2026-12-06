<template>
  <div
    ref="filterMultipleSelector"
    class="relative max-w-full max-scr-576:w-full"
    :class="isMobileBreakPoint ? 'w-full' : 'inline-flex w-auto shrink-0'"
  >
    <!-- Trigger: a bare text button (no border, radius, background or
         padding); the label is Figma Filter Bar: Button Text. Hovered or
         open, it stays in primary ink (in dark mode too). Its icons are drawn
         with a 1.5px stroke. -->
    <button
      type="button"
      class="flex items-center justify-between gap-sp-s rounded-none border-none bg-transparent! p-0 type-button text-primary transition-colors duration-moderate hover:text-primary! aria-expanded:text-primary! dark:text-[#f2f2f7] [&_svg]:stroke-[1.5px]"
      :class="isMobileBreakPoint ? 'w-full' : 'w-auto max-scr-576:w-full'"
      :aria-expanded="isOpen"
      aria-haspopup="true"
      @click="toggleOpen"
    >
      <span class="flex min-w-0 flex-1 items-center gap-sp-s">
        <DynamicIcon
          :data="{
            iconName: icon || 'plane',
            iconColor: 'var(--color-primary)',
          }"
          class="shrink-0 stroke-[1.5px]"
          aria-hidden="true"
        />
        <span class="whitespace-nowrap">{{ placeholder }}</span>
      </span>
      <ChevronDown
        width="20px"
        class="ml-auto shrink-0 text-neutral-600 transition-transform duration-moderate dark:text-[#f2f2f7]"
        :class="{ 'rotate-180': isOpen }"
        aria-hidden="true"
      />
    </button>

    <!-- Dropdown panel -->
    <transition
      enter-active-class="transition ease-out duration-base"
      leave-active-class="transition ease-in duration-fast"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-show="isOpen"
        class="flex w-[max(260px,100%)] max-w-[min(360px,calc(100vw-2rem))] flex-col border border-neutral-200 bg-white shadow-card dark:border-[#27272a] dark:bg-awards-dark dark:shadow-[0px_10px_24px_0px_rgba(0,0,0,0.7)]"
        :class="isMobileBreakPoint ? PANEL.mobile : PANEL.desktop"
      >
        <!-- Mobile: title + close button -->
        <div
          v-if="isMobileBreakPoint"
          class="flex shrink-0 items-center justify-between pb-sp-m"
        >
          <span class="type-subtitle-2 dark:text-[#f2f2f7]">{{
            placeholder
          }}</span>
          <button
            type="button"
            class="cursor-pointer rounded-none border-none bg-transparent! p-0 text-primary transition-opacity duration-fast hover:opacity-50 dark:text-[#e4e4e7] [&_svg]:stroke-[1.5px]"
            :aria-label="`Close ${placeholder} filter`"
            @click="closeDropdown"
          >
            <X width="32px" aria-hidden="true" />
          </button>
        </div>

        <!-- Search -->
        <div
          class="flex shrink-0 items-center gap-sp-s border-b border-neutral-200 px-sp-m py-sp-sm dark:border-[#27272a]"
        >
          <SearchIcon
            class="shrink-0 text-neutral-400 dark:text-[#71717a]"
            width="16px"
            aria-hidden="true"
          />
          <input
            v-model="searchQuery"
            class="m-0 w-full flex-1 appearance-none rounded-none border-none bg-transparent p-0 type-button text-primary placeholder:pb-sp-sm placeholder:text-neutral-500 placeholder:opacity-100 focus:ring-1 focus:ring-[#2563eb] focus:outline-hidden dark:bg-[#231f20] dark:text-[#e4e4e7] dark:placeholder:text-[#71717a]"
            type="text"
            placeholder="Search..."
            :aria-label="`Search ${placeholder}`"
          />
        </div>

        <!-- Items list. Each row wraps a FormCheckbox and takes the hover. -->
        <div
          class="flex min-h-0 flex-1 flex-col overflow-y-auto py-sp-xs"
          role="group"
          :aria-label="`${placeholder} options`"
        >
          <div
            v-for="(item, itemIndex) in filteredData"
            :key="`checkbox-${itemIndex}`"
            class="cursor-pointer px-sp-m py-sp-sm transition-colors duration-100 hover:bg-neutral-100 dark:hover:bg-white/5"
            @click="handleCheckboxChange(item, !item.selected)"
          >
            <FormCheckbox
              :id="`${placeholder}-${itemIndex}`"
              :model-value="item.selected"
              :label="item.title"
              @update:modelValue="handleCheckboxChange(item, $event)"
              @click.stop
            />
          </div>
          <p
            v-if="filteredData.length === 0"
            class="px-sp-m py-sp-m text-center type-subtitle-4 text-neutral-500 dark:text-[#71717a]"
          >
            No results for "{{ searchQuery }}"
          </p>
        </div>

        <!-- Desktop: Clear / Apply actions. Two pills that swap ink and
             ground on hover: Clear is black on white, Apply white on primary.
             In dark mode they keep their dark colours when hovered. -->
        <div
          v-if="!isMobileBreakPoint"
          class="flex shrink-0 gap-sp-s border-t border-neutral-200 p-sp-s dark:border-[#27272a]"
        >
          <button
            type="button"
            class="flex-1 rounded-full border border-black bg-white px-sp-sm py-sp-xs font-secondary text-black hover:border-white hover:bg-black hover:text-white dark:border dark:border-[#3f3f46] dark:bg-transparent dark:text-[#e4e4e7] dark:hover:border-[#3f3f46] dark:hover:bg-transparent dark:hover:text-[#e4e4e7]"
            @click="clearAll"
          >
            Clear
          </button>
          <button
            type="button"
            class="flex-1 rounded-full border border-white bg-primary px-sp-sm py-sp-xs font-secondary text-white hover:border-black hover:bg-white hover:text-black dark:border-transparent dark:bg-[#fafafa] dark:text-[#09090b] dark:hover:border-transparent dark:hover:bg-[#fafafa] dark:hover:text-[#09090b]"
            @click="closeDropdown"
          >
            Apply
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script lang="ts" setup>
import { ChevronDown, Search as SearchIcon, X } from 'lucide-vue-next'
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'
import FormCheckbox from './FormCheckbox.vue'
import { useUIstore } from '../internal/stores'

const uiStore = useUIstore()
const isMobileBreakPoint = computed(() => uiStore.isMobileBreakPoint)

const emit = defineEmits(['selected'])

const props = defineProps<{
  data?: any[]
  icon?: string
  placeholder?: string
}>()

// Desktop: a dropdown under the trigger. Mobile: a full-screen overlay.
const PANEL = {
  desktop:
    'absolute left-0 top-[calc(100%+var(--spacing-sp-s))] z-20 max-h-[360px] min-w-[260px]',
  mobile: 'fixed inset-0 z-50 max-h-none min-w-0 p-sp-l',
}

const searchQuery = ref('')
const isOpen = ref(false)
const currentSelected = ref<any[]>([])
const filterMultipleSelector = ref<HTMLElement | null>(null)
const hasChanged = ref(false)

watch(
  () => props.data,
  (newData) => {
    currentSelected.value = (newData || []).filter((item) => item.selected)
  },
  { immediate: true, deep: true },
)

const handleCheckboxChange = (item: any, checked: boolean) => {
  hasChanged.value = true
  item.selected = checked

  if (checked) {
    if (!currentSelected.value.find((i) => i.value === item.value)) {
      currentSelected.value.push(item)
    }
  } else {
    currentSelected.value = currentSelected.value.filter(
      (i) => i.value !== item.value,
    )
  }

  if (isMobileBreakPoint.value) {
    emit('selected', [...currentSelected.value])
  }
}

const toggleOpen = () => {
  isOpen.value = !isOpen.value
}

const filteredData = computed(() => {
  return (props.data || []).filter((item) =>
    item.title.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})

function clearAll() {
  if (!props.data) return
  props.data.forEach((item) => {
    item.selected = false
  })
  currentSelected.value = []
  hasChanged.value = true
  emit('selected', [])
}

function closeDropdown() {
  if (!isOpen.value) return
  isOpen.value = false
  searchQuery.value = ''
  if (hasChanged.value) {
    emit('selected', [...currentSelected.value])
    hasChanged.value = false
  }
}

function handleClickOutside(event: Event) {
  if (!filterMultipleSelector.value) return
  if (
    event.target &&
    filterMultipleSelector.value.contains(event.target as Node)
  )
    return
  if (isOpen.value) {
    isOpen.value = false
    searchQuery.value = ''
    if (hasChanged.value) {
      emit('selected', [...currentSelected.value])
      hasChanged.value = false
    }
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
