<script setup lang="ts">
import sparkleIcon from './assets/icon-sparkle.svg'
import { nextTick, ref } from 'vue'
import { revealAccordionPanel } from '../internal/utils/revealAccordionPanel'
import { useSettledToggle } from '../internal/composables/useSettledToggle'

export interface AwardsCategory {
  id: string
  /** The pillar, e.g. Cruise, Stay, Land. */
  name: string
  /** Gold small caps over the name, e.g. "Range Best Awards 2027". */
  eyebrow?: string
  icon?: string
  iconAlt?: string
  /** HTML. */
  descriptionHtml?: string
  /** The award categories in this pillar. */
  items?: string[]
}

/**
 * An awards pillar on a dark card: icon, gold eyebrow, name and dek, opening
 * to the list of its award categories ("Show Categories" / "Show Less").
 */
const props = withDefaults(defineProps<AwardsCategory & { open?: boolean }>(), {
  eyebrow: '',
  icon: '',
  iconAlt: '',
  descriptionHtml: '',
  items: () => [],
  open: false,
})

const isOpen = ref(props.open)
const panelEl = ref<HTMLElement | null>(null)
const collapseEl = ref<HTMLElement | null>(null)
// The label and chevron follow the panel once it has finished moving.
const settledOpen = useSettledToggle(isOpen, collapseEl)

const toggle = () => {
  isOpen.value = !isOpen.value
  nextTick(() => revealAccordionPanel(panelEl.value, isOpen.value))
}

// The global button styles paint a white pill; these are bare.
const BARE =
  'rounded-none border-0 bg-transparent font-secondary text-white shadow-none'
const ACTION =
  'items-center gap-sp-s px-sp-m py-sp-s type-caption-2 uppercase transition-colors duration-base'
const CHEVRON =
  'size-5 stroke-[1.5px] transition-transform duration-base scr-768:size-6'
</script>

<template>
  <article
    ref="panelEl"
    class="scroll-mt-[100px] overflow-hidden rounded-brd-m bg-awards-dark text-white shadow-card scr-768:scroll-mt-[140px]"
  >
    <!-- Not in the Figma file (its pillar header is a different layout): the
         card keeps its look on the nearest styles (see S15). The scroll
         margin clears the fixed header when a toggle scrolls the card into
         view. -->
    <button
      type="button"
      data-part="toggle"
      class="group/toggle grid w-full cursor-pointer grid-cols-[64px_minmax(0,1fr)] items-center gap-sp-m px-sp-ml pt-sp-ml pb-0 text-left scr-768:grid-cols-[102px_minmax(0,1fr)_auto] scr-768:gap-0 scr-768:px-sp-l scr-768:py-sp-ml"
      :class="BARE"
      :aria-expanded="isOpen"
      @click="toggle"
    >
      <img
        v-if="icon"
        class="size-16 scr-768:size-[102px]"
        :src="icon"
        :alt="iconAlt"
      />
      <span class="flex flex-col gap-sp-s">
        <span
          v-if="eyebrow"
          class="flex items-center gap-sp-sm type-caption-1 text-awards-gold uppercase scr-768:type-caption-2"
        >
          <img class="block size-4" :src="sparkleIcon" alt="" />
          {{ eyebrow }}
        </span>
        <span class="type-heading-2">{{ name }}</span>
        <span
          v-if="descriptionHtml"
          class="max-w-[650px] type-body-3 scr-768:type-subtitle-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
          v-html="descriptionHtml"
        ></span>
      </span>
      <span
        v-if="!settledOpen"
        class="flex group-hover/toggle:text-awards-gold max-scr-768:hidden"
        :class="ACTION"
      >
        Show Categories
        <svg
          :class="CHEVRON"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 9L12 15L18 9"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </button>

    <div
      ref="collapseEl"
      class="grid transition-[grid-template-rows,opacity] duration-slow ease-[ease-in-out]"
      :class="
        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      "
    >
      <div class="overflow-hidden">
        <!-- The list lines up under the title text. -->
        <ul
          class="m-0 mt-sp-m list-disc pt-sp-ml pr-sp-ml pb-sp-2xl pl-sp-xl type-heading-4 leading-body scr-768:mt-0 scr-768:pt-sp-m scr-768:pr-sp-l scr-768:pb-sp-s scr-768:pl-[59px]"
        >
          <li v-for="item in items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>

    <!-- Desktop only; rendered once the panel has finished opening. -->
    <button
      v-if="settledOpen"
      type="button"
      class="mr-sp-m mb-sp-ml ml-auto hidden cursor-pointer hover:text-awards-gold scr-768:flex"
      :class="[BARE, ACTION]"
      @click="toggle"
    >
      Show Less
      <svg
        class="rotate-180"
        :class="CHEVRON"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 9L12 15L18 9"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <button
      type="button"
      class="m-sp-ml flex w-[calc(100%-2*var(--spacing-sp-ml))] items-center justify-center gap-sp-s rounded-brd-round border border-white/20 bg-transparent px-sp-sm py-sp-sm type-caption-1 text-white uppercase shadow-none transition-colors duration-base hover:border-awards-gold hover:text-awards-gold scr-768:hidden"
      :class="{ 'mt-0': isOpen }"
      :aria-expanded="isOpen"
      @click="toggle"
    >
      {{ settledOpen ? 'Show Less' : 'Show Categories' }}
      <svg
        :class="[CHEVRON, { 'rotate-180': settledOpen }]"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 9L12 15L18 9"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </article>
</template>
