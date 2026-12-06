<script lang="ts" setup>
import BrandLogo from './BrandLogo.vue'
import PillBadge from './PillBadge.vue'

/**
 * An offer's perk between two rules: the Ensemble Exclusive seal (or an
 * "Offer" pill when the offer isn't exclusive) hanging over the top rule,
 * then the title, the details and a footnote, on the 664px column.
 */
withDefaults(
  defineProps<{
    title?: string
    /** Pre-rendered rich text. */
    descriptionHtml?: string
    /** Closing line, e.g. how to book. */
    footnote?: string
    /** Show the Ensemble Exclusive seal instead of the "Offer" pill. */
    exclusive?: boolean
    badgeLabel?: string
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    title: '',
    descriptionHtml: '',
    footnote: '',
    exclusive: false,
    badgeLabel: 'Offer',
    headingLevel: 'h2',
  },
)
</script>

<template>
  <div
    class="relative w-full border-y border-primary px-sp-m py-sp-xl text-primary scr-1024:px-sp-4xl"
    :class="{ 'pt-[72px]': exclusive }"
  >
    <!-- The seal hangs 52px over the top rule; the extra top padding on an
         exclusive perk keeps it clear of the title. -->
    <div class="relative mx-auto flex w-full max-w-article flex-col gap-sp-ml">
      <BrandLogo
        v-if="exclusive"
        data-part="seal"
        class="absolute -top-[124px] left-0 h-[100px] w-[78px]"
        mark="ensemble-exclusive-seal"
      />
      <PillBadge
        v-else
        data-part="badge"
        class="absolute -top-[68px] left-0"
        variant="solid"
        :label="badgeLabel"
      />
      <component :is="headingLevel" v-if="title" class="m-0 type-heading-2">
        {{ title }}
      </component>
      <!-- Contentful blank paragraphs keep their 32px line, as in the
           itinerary. -->
      <div
        v-if="descriptionHtml"
        data-part="description"
        class="type-body-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:min-h-sp-l"
        v-html="descriptionHtml"
      />
      <p
        v-if="footnote"
        data-part="footnote"
        class="m-0 type-body-3 font-semibold"
      >
        {{ footnote }}
      </p>
    </div>
  </div>
</template>
