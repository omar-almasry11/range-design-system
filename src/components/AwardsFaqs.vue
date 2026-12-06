<script setup lang="ts">
import { getCurrentInstance, ref } from 'vue'

export interface AwardsFaq {
  question: string
  /** HTML. */
  answerHtml?: string
}

/**
 * The awards FAQs: the whole block folds under its big heading (closed to
 * start, per Figma), and each question inside opens on its own.
 */
withDefaults(
  defineProps<{
    title?: string
    items?: AwardsFaq[]
  }>(),
  {
    title: 'FAQs',
    items: () => [],
  },
)

const uid = `awards-faqs-${getCurrentInstance()?.uid ?? 0}`
const sectionOpen = ref(false)
const openItems = ref(new Set<number>())
const toggleItem = (index: number) => {
  if (openItems.value.has(index)) openItems.value.delete(index)
  else openItems.value.add(index)
}

// Not in the Figma file as styles: kept on the nearest ones (see S15).
// The global button styles paint a white pill; these are bare.
const TOGGLE =
  'flex w-full items-center justify-between gap-sp-m rounded-none bg-transparent p-0 text-left font-secondary text-black hover:text-white'
const ICON =
  'size-6 shrink-0 stroke-primary stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round] scr-768:size-8'
// Two crossed bars; open collapses the vertical one into a minus.
const ICON_VERTICAL =
  'origin-center transition-transform duration-moderate ease-[ease] [transform-box:fill-box]'
const COLLAPSE =
  'grid transition-[grid-template-rows] duration-moderate ease-in-out'
</script>

<template>
  <div>
    <button
      type="button"
      class="mb-sp-s h-[104px] border-0 border-b border-primary scr-768:mb-sp-xl scr-768:h-[120px]"
      :class="TOGGLE"
      :aria-expanded="sectionOpen"
      :aria-controls="`${uid}-panel`"
      @click="sectionOpen = !sectionOpen"
    >
      <h2 class="m-0 type-subtitle-1 text-primary">{{ title }}</h2>
      <svg :class="ICON" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12H19" />
        <path
          :class="[ICON_VERTICAL, { 'scale-y-0': sectionOpen }]"
          d="M12 5V19"
        />
      </svg>
    </button>

    <div
      :class="[COLLAPSE, sectionOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]']"
    >
      <div class="overflow-hidden">
        <div
          :id="`${uid}-panel`"
          :aria-hidden="!sectionOpen"
          class="flex flex-col gap-sp-ml rounded-brd-m bg-white p-sp-ml scr-768:px-sp-3xl scr-768:py-sp-xl"
        >
          <template v-for="(item, index) in items" :key="index">
            <div
              v-if="index > 0"
              data-part="rule"
              class="h-px w-full shrink-0 bg-neutral-200"
            />
            <div>
              <button
                type="button"
                class="border-none"
                :class="TOGGLE"
                :aria-expanded="openItems.has(index)"
                :aria-controls="`${uid}-${index}`"
                @click="toggleItem(index)"
              >
                <h3 class="m-0 flex-1 type-heading-3 text-primary">
                  {{ item.question }}
                </h3>
                <svg
                  :class="ICON"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M5 12H19" />
                  <path
                    :class="[
                      ICON_VERTICAL,
                      { 'scale-y-0': openItems.has(index) },
                    ]"
                    d="M12 5V19"
                  />
                </svg>
              </button>
              <div
                :class="[
                  COLLAPSE,
                  openItems.has(index) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                ]"
              >
                <div class="overflow-hidden">
                  <div
                    :id="`${uid}-${index}`"
                    :aria-hidden="!openItems.has(index)"
                    class="pt-sp-s type-subtitle-3 text-neutral-600 [&_a]:underline [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
                    v-html="item.answerHtml"
                  ></div>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
