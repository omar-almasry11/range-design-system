<script lang="ts" setup>
import { computed, getCurrentInstance } from 'vue'
import CtaButton from './CtaButton.vue'
import OfferCard from './OfferCard.vue'
import type { OfferCardItem, OfferCardVariant } from './OfferCard.vue'

const props = withDefaults(
  defineProps<{
    offers?: OfferCardItem[]
    /** Passed to every card. */
    variant?: OfferCardVariant
    /** Optional section heading (h2). */
    title?: string
    subtitle?: string
    /** Secondary CTA beside the heading, e.g. "View All Offers". */
    linkText?: string
    linkUrl?: string
    /** Heading level of each card title. Defaults to h3 under the h2 title. */
    cardHeadingLevel?: 'h2' | 'h3' | 'h4'
  }>(),
  {
    offers: () => [],
    variant: 'listing',
    title: '',
    subtitle: '',
    linkText: 'View All Offers',
    linkUrl: '',
    cardHeadingLevel: 'h3',
  },
)

const headingId = `offer-card-grid-${getCurrentInstance()?.uid ?? Date.now()}`
const hasHeader = computed(() =>
  Boolean(props.title || props.subtitle || props.linkUrl),
)
</script>

<template>
  <section
    v-if="offers.length"
    data-part="offer-card-grid"
    class="flex w-full max-w-sp-scr-1440 flex-col gap-sp-ml"
    :aria-labelledby="title ? headingId : undefined"
  >
    <!-- Stacked on mobile; heading left and CTA hard right from 1024px. -->
    <header
      v-if="hasHeader"
      class="flex flex-col items-start gap-sp-m scr-1024:flex-row scr-1024:items-center scr-1024:justify-between scr-1024:gap-sp-l"
    >
      <div class="flex flex-col gap-sp-s">
        <h2
          v-if="title"
          :id="headingId"
          class="m-0 type-subtitle-1 text-primary"
          v-html="title"
        />
        <p
          v-if="subtitle"
          class="m-0 type-subtitle-3 text-primary"
          v-html="subtitle"
        />
      </div>

      <CtaButton
        v-if="linkUrl"
        class="shrink-0 normal-case! scr-1024:ml-auto"
        :href="linkUrl"
        secondary
      >
        {{ linkText }}
      </CtaButton>
    </header>

    <ul
      class="m-0 grid w-full list-none grid-cols-1 gap-sp-l p-0 scr-1024:grid-cols-3"
    >
      <li v-for="offer in offers" :key="offer.href">
        <OfferCard
          v-bind="offer"
          class="h-full"
          :variant="variant"
          :heading-level="cardHeadingLevel"
        />
      </li>
    </ul>
  </section>
</template>
