<script setup lang="ts">
export interface AwardsTimelineStep {
  title: string
  /** Small caps dates, e.g. "September 21 – November 12, 2026". */
  date?: string
  /** HTML. */
  descriptionHtml?: string
}

/**
 * The awards calendar: numbered steps joined by a rule, three across on
 * desktop and a vertical list on mobile.
 */
withDefaults(defineProps<{ steps?: AwardsTimelineStep[] }>(), {
  steps: () => [],
})
</script>

<template>
  <ol
    class="m-0 flex list-none flex-col gap-sp-l p-0 text-primary scr-768:grid scr-768:grid-cols-3 scr-768:gap-0"
    aria-label="Awards timeline"
  >
    <!-- Figma Awards page: Heading 2 step titles, Caption 2 dates in Neutral
         600, Body 3 copy. Three across from 768px, a vertical list below. -->
    <!-- The ::before is the rule from this step's number to the next: down
         the left on mobile, across from the number on desktop. -->
    <li
      v-for="(step, index) in steps"
      :key="index"
      class="relative flex min-h-[54px] flex-row gap-sp-ml before:absolute before:top-0 before:left-[17px] before:h-[calc(100%+var(--spacing-sp-l))] before:w-px before:bg-awards-rule before:content-[''] last:before:hidden scr-768:min-h-0 scr-768:flex-col scr-768:gap-sp-m scr-768:before:top-[25px] scr-768:before:right-sp-sm scr-768:before:left-[75px] scr-768:before:h-px scr-768:before:w-auto"
    >
      <!-- No Figma text style for the numbers: Heading 4 in the 36px circle,
           Heading 2 in the 63px one. -->
      <span
        data-part="number"
        class="z-1 grid size-9 flex-none place-items-center rounded-brd-round bg-awards-dark type-heading-4 text-white scr-768:size-[63px] scr-768:type-heading-2"
        >{{ index + 1 }}</span
      >
      <div class="flex flex-col gap-sp-sm">
        <h3 class="type-heading-2">{{ step.title }}</h3>
        <span
          v-if="step.date"
          class="block type-caption-2 text-neutral-600 uppercase"
          >{{ step.date }}</span
        >
        <div
          v-if="step.descriptionHtml"
          class="max-w-[210px] type-body-3 scr-768:max-w-[262px] [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
          v-html="step.descriptionHtml"
        ></div>
      </div>
    </li>
  </ol>
</template>
