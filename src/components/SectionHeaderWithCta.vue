<script lang="ts" setup>
import { computed } from 'vue'
import CtaButton from './CtaButton.vue'

/**
 * - `split`   — left title; dek and CTA share a row on desktop (CTA hard
 *               right, desktop only). Root is `display: contents`, so the
 *               title and the dek row lay out in the *parent's* flow.
 * - `stacked` — title and dek centred on desktop, left on mobile; the CTA is
 *               a full-width button on mobile only.
 * - `plain`   — title and dek, no CTA.
 * - `compact` — smaller (subtitle-2) centred title and dek, no CTA.
 * - `aside`   — title, dek and CTA stacked and left-aligned, for a column
 *               beside the content. CTA on desktop only; below 1024px the
 *               page shows its own after the content.
 */
export type SectionHeaderWithCtaVariant =
  'split' | 'stacked' | 'plain' | 'compact' | 'aside'

const props = withDefaults(
  defineProps<{
    /** Heading text. Rendered as HTML — Contentful titles can carry entities. */
    title?: string
    /** Optional dek. Rendered as HTML. */
    subtitle?: string
    /** CTA label. The CTA renders only when both `ctaText` and `ctaHref` are set. */
    ctaText?: string
    ctaHref?: string
    variant?: SectionHeaderWithCtaVariant
    /** `h1` on directory/list pages where this is the page title. */
    headingLevel?: 'h1' | 'h2' | 'h3'
    /** `stacked` only: centre the title on mobile too (desktop is always centred). */
    mobileTitleCenter?: boolean
  }>(),
  {
    title: '',
    subtitle: '',
    ctaText: '',
    ctaHref: '',
    variant: 'split',
    headingLevel: 'h2',
    mobileTitleCenter: false,
  },
)

const hasSubtitle = computed(() => !!props.subtitle?.trim())

// `plain` and `compact` never show a CTA, whatever is passed.
const hasCta = computed(
  () =>
    !!props.ctaText &&
    !!props.ctaHref &&
    (props.variant === 'split' ||
      props.variant === 'stacked' ||
      props.variant === 'aside'),
)

// `split` always keeps the dek row: on desktop an empty dek still grows to
// push the CTA right and holds the row's height. The other variants drop the
// row when it would be empty.
const showIntro = computed(
  () => props.variant === 'split' || hasSubtitle.value || hasCta.value,
)

// Per-variant classes for each part.
const VARIANT: Record<
  SectionHeaderWithCtaVariant,
  { root: string; title: string; intro: string; subtitle: string; cta: string }
> = {
  // Ported as-is from TitleWithCTA `type-a`. `contents` wins over `flex`, so
  // the box-level classes on the root are inert; they are kept for parity.
  // Padding right at ≤1150px: the source declared 2rem at ≤1024 then 1rem at
  // ≤1150; the later rule always won, so only the effective value is kept.
  split: {
    root: 'pointer-events-none contents w-full max-w-sp-scr-1440 flex-col scr-320:absolute scr-320:top-0 scr-320:h-full scr-320:px-sp-m scr-1024:relative scr-1024:h-sp-hd scr-1024:px-0',
    title:
      'pointer-events-auto self-start type-subtitle-1 [@media(max-width:1150px)]:pr-sp-m',
    intro:
      'pointer-events-auto flex h-full w-full items-center justify-between scr-320:flex-col scr-320:items-start max-scr-1024:h-auto scr-1024:flex-row',
    subtitle:
      'pointer-events-auto grow px-0 py-sp-s scr-320:w-full [@media(max-width:1150px)]:pr-sp-m',
    cta: 'pointer-events-auto mt-sp-m max-scr-1024:hidden scr-1024:ml-auto',
  },
  stacked: {
    root: 'pointer-events-none flex w-full max-w-sp-scr-1440 flex-col scr-320:absolute scr-320:top-0 scr-320:h-[calc(100%-55px)] scr-320:flex-col scr-320:justify-between scr-320:px-sp-ml scr-1024:relative scr-1024:h-sp-hd scr-1024:justify-start scr-1024:px-0',
    title:
      'pointer-events-auto pt-sp-l type-subtitle-1 scr-1024:mb-sp-ml scr-1024:pt-0',
    intro:
      'flex flex-col scr-320:h-full scr-320:justify-between scr-1024:h-[18px]',
    subtitle: 'scr-320:text-left scr-1024:text-center',
    cta: 'pointer-events-auto scr-576:w-full scr-1024:hidden',
  },
  plain: {
    root: 'pointer-events-none flex w-full max-w-sp-scr-1440 flex-col scr-1024:relative scr-1024:justify-start scr-1024:px-0',
    title: 'type-subtitle-1',
    intro: '',
    subtitle: '',
    cta: '',
  },
  aside: {
    root: 'flex w-full flex-col items-start gap-sp-m',
    title: 'm-0 text-left type-subtitle-1',
    intro: 'flex w-full flex-col items-start gap-sp-l',
    subtitle: 'm-0 text-left',
    cta: 'max-scr-1024:hidden',
  },
  compact: {
    root: 'flex max-w-sp-scr-1440 flex-col scr-320:w-3/4 scr-320:flex-col scr-320:justify-between scr-320:gap-sp-m scr-320:px-sp-ml scr-1024:h-sp-hd scr-1024:w-full scr-1024:justify-start scr-1024:px-0',
    title: 'mb-0! type-subtitle-2 scr-320:text-center scr-1024:text-center',
    intro:
      'flex flex-col scr-320:h-full scr-320:justify-between scr-1024:h-[18px]',
    subtitle: 'scr-320:text-center scr-1024:text-center',
    cta: '',
  },
}

// `stacked` only: left on mobile and centred from 1024px, or centred on
// mobile too with `mobileTitleCenter`.
const stackedTitleAlign = computed(() => {
  if (props.variant !== 'stacked') return ''
  return props.mobileTitleCenter
    ? 'text-center'
    : 'scr-320:text-left scr-1024:text-center'
})
</script>

<template>
  <div :class="VARIANT[variant].root">
    <component
      :is="headingLevel"
      data-part="title"
      :class="[VARIANT[variant].title, stackedTitleAlign]"
      v-html="title"
    />
    <div v-if="showIntro" data-part="intro" :class="VARIANT[variant].intro">
      <!-- An empty dek is kept on desktop only, as a spacer. -->
      <p
        data-part="subtitle"
        class="type-subtitle-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        :class="[
          VARIANT[variant].subtitle,
          { 'scr-320:hidden scr-1024:block': !hasSubtitle },
        ]"
        v-html="subtitle"
      />
      <CtaButton
        v-if="hasCta"
        data-part="cta"
        :class="VARIANT[variant].cta"
        :href="ctaHref"
        :secondary="true"
      >
        {{ ctaText }}
      </CtaButton>
    </div>
  </div>
</template>
