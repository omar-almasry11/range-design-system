<template>
  <section
    v-if="items.length"
    data-part="ruled-promo-list"
    class="flex w-full flex-col items-center"
  >
    <!-- The Section around it owns the gutter and the space above and below. -->
    <div class="flex w-full max-w-[1280px] flex-col gap-sp-xl">
      <component :is="headingLevel" v-if="title" class="m-0 type-subtitle-1">
        {{ title }}
      </component>
      <!-- The rows share their rules: every row after the first drops its
           top rule. -->
      <ul
        class="m-0 flex list-none flex-col p-0 [&_li+li_[data-part=link]]:border-t-0"
      >
        <li v-for="item in items" :key="item.href">
          <RuledPromoLink
            :title="item.title"
            :href="item.href"
            :image="item.image"
            :image-alt="item.imageAlt"
            :eyebrow="item.eyebrow"
            :cta-text="item.ctaText ?? ctaText"
            :heading-level="title ? 'h3' : headingLevel"
          />
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts" setup>
import RuledPromoLink from './RuledPromoLink.vue'

export interface RuledPromoItem {
  title: string
  href: string
  image?: string
  imageAlt?: string
  eyebrow?: string
  /** Overrides the list's `ctaText` for this row. */
  ctaText?: string
}

/**
 * Several RuledPromoLink rows under an optional heading, sharing their rules
 * (one line between rows, not two). Renders nothing without items.
 */
withDefaults(
  defineProps<{
    items: RuledPromoItem[]
    /** Optional heading, e.g. "Princess Cruises ships". */
    title?: string
    /** "View …" text for every row; leave empty for the large arrow. */
    ctaText?: string
    /** The heading's level; rows sit one level below it. */
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    title: '',
    ctaText: '',
    headingLevel: 'h2',
  },
)
</script>
