<template>
  <section
    v-if="items.length"
    class="mb-sp-l flex w-full justify-center bg-neutral-100 py-sp-2xl scr-1024:mb-sp-2xl"
  >
    <!-- Grey runs edge to edge; the content keeps the page's 1280px column so
         it lines up with the sections around it. -->
    <div
      class="flex w-full max-w-[1280px] flex-col gap-sp-l px-sp-ml scr-1024:px-sp-l"
    >
      <SectionHeaderWithCta
        :title="title"
        :subtitle="subtitle"
        :cta-text="ctaText"
        :cta-href="ctaHref"
        :heading-level="headingLevel"
      />

      <DirectoryCardGrid
        :items="items"
        :heading-level="cardHeadingLevel"
        :initial-count="initialCount"
      />

      <!-- SectionHeaderWithCta shows its CTA on desktop only. -->
      <CtaButton
        v-if="ctaText && ctaHref"
        data-part="mobile-cta"
        class="scr-1024:hidden"
        secondary
        :href="ctaHref"
      >
        {{ ctaText }}
      </CtaButton>
    </div>
  </section>
</template>

<script lang="ts" setup>
import CtaButton from './CtaButton.vue'
import type { DirectoryCardItem } from './DirectoryCard.vue'
import DirectoryCardGrid from './DirectoryCardGrid.vue'
import SectionHeaderWithCta from './SectionHeaderWithCta.vue'

/**
 * A full-width grey panel of directory cards under a section header, e.g. a
 * ship's cruise line on a ship profile, or a cruise line's ships. Cards are
 * DirectoryCard at their two-up directory width. Renders nothing without items.
 */
withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    /** CTA label; shown with `ctaHref` (header on desktop, button on mobile). */
    ctaText?: string
    ctaHref?: string
    items?: DirectoryCardItem[]
    /** The panel title's level; card titles are one level below. */
    headingLevel?: 'h2' | 'h3'
    cardHeadingLevel?: 'h2' | 'h3'
    /** Cards shown before "Show More". */
    initialCount?: number
  }>(),
  {
    title: '',
    subtitle: '',
    ctaText: '',
    ctaHref: '',
    items: () => [],
    headingLevel: 'h2',
    cardHeadingLevel: 'h3',
    initialCount: 6,
  },
)
</script>
