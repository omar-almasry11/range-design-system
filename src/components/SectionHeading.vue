<script lang="ts" setup>
import { computed } from 'vue'
import CtaButton from './CtaButton.vue'

/**
 * A section's eyebrow, title, subtitle and optional button, as in the
 * Figma section headers (e.g. the "Stories" grid): title in Subtitle 1,
 * subtitle in Subtitle 3 right under it, the button on the subtitle's row,
 * at the right, on desktop.
 *
 * Usually rendered by Section, which also repeats the button full width at
 * the end of the section on mobile (Figma's mobile layout). On its own,
 * set `ctaOnMobile` to keep the button here on mobile too.
 */
export type SectionHeadingTitleTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p'
export type SectionHeadingSubtitleTag = 'p' | 'div' | 'h2' | 'h3' | 'h4'
/** `lg`: Figma Subtitle 1 (48 → 72px). `md`: Subtitle 2 (32 → 48px). */
export type SectionHeadingSize = 'lg' | 'md'
/** `center-desktop`: left-aligned on mobile, centred from 1024px. */
export type SectionHeadingAlign = 'start' | 'center' | 'center-desktop'
/** `light`: white text, for dark backgrounds. */
export type SectionHeadingTone = 'dark' | 'light'

const props = withDefaults(
  defineProps<{
    /** Rendered as HTML: Contentful titles can carry entities and <br>. */
    title?: string
    /** Rendered as HTML. Use `subtitleTag="div"` when it holds paragraphs. */
    subtitle?: string
    /** Small uppercase line above the title. Rendered as HTML. */
    eyebrow?: string
    /** Match the page outline: `h1` when this is the page's title. */
    titleTag?: SectionHeadingTitleTag
    subtitleTag?: SectionHeadingSubtitleTag
    size?: SectionHeadingSize
    align?: SectionHeadingAlign
    tone?: SectionHeadingTone
    /** The button shows only when both are set. */
    ctaText?: string
    ctaHref?: string
    /** Show the button here on mobile too (default: desktop only). */
    ctaOnMobile?: boolean
  }>(),
  {
    title: '',
    subtitle: '',
    eyebrow: '',
    titleTag: 'h2',
    subtitleTag: 'p',
    size: 'lg',
    align: 'start',
    tone: 'dark',
    ctaText: '',
    ctaHref: '',
    ctaOnMobile: false,
  },
)

const hasSubtitle = computed(() => !!props.subtitle?.trim())
const hasCta = computed(() => !!props.ctaText && !!props.ctaHref)

const TITLE: Record<SectionHeadingSize, string> = {
  lg: 'type-subtitle-1',
  md: 'type-subtitle-2',
}

const TONE: Record<SectionHeadingTone, string> = {
  dark: 'text-primary',
  light: 'text-white',
}

// The button shares the subtitle's row, at the right, from 1024px. Centred
// headings keep the row a column, so the button sits under the subtitle.
const ALIGN: Record<
  SectionHeadingAlign,
  { root: string; row: string; cta: string }
> = {
  start: {
    root: '',
    row: 'scr-1024:flex-row scr-1024:items-center scr-1024:justify-between',
    cta: 'scr-1024:ml-auto',
  },
  center: {
    root: 'items-center text-center',
    row: 'items-center scr-1024:justify-center',
    cta: '',
  },
  'center-desktop': {
    root: 'scr-1024:items-center scr-1024:text-center',
    row: 'scr-1024:items-center scr-1024:justify-center',
    cta: '',
  },
}
</script>

<template>
  <header
    class="flex w-full flex-col gap-sp-sm"
    :class="[TONE[tone], ALIGN[align].root]"
  >
    <!-- 12px (the gap) between the eyebrow, the title and the subtitle row.
         Figma: 16px from the eyebrow to the title, so 4px more here. -->
    <p
      v-if="eyebrow"
      data-part="eyebrow"
      class="m-0 mb-sp-2xs type-caption-1 uppercase"
      v-html="eyebrow"
    />
    <component
      :is="titleTag"
      v-if="title"
      data-part="title"
      class="m-0"
      :class="TITLE[size]"
      v-html="title"
    />
    <!-- The subtitle sits 12px under the title (Figma has no gap; see S21). -->
    <div
      v-if="hasSubtitle || hasCta"
      data-part="row"
      class="flex w-full flex-col gap-sp-m scr-1024:gap-sp-l"
      :class="ALIGN[align].row"
    >
      <!-- Rich-text subtitles: their paragraphs are spaced out. -->
      <component
        :is="subtitleTag"
        v-if="hasSubtitle"
        data-part="subtitle"
        class="m-0 type-subtitle-3 text-pretty [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0 [&_p+p]:mt-sp-m"
        v-html="subtitle"
      />
      <!-- Desktop only, unless `ctaOnMobile`. -->
      <CtaButton
        v-if="hasCta"
        class="shrink-0 self-start scr-1024:self-auto"
        :class="[ALIGN[align].cta, { 'max-scr-1024:hidden': !ctaOnMobile }]"
        :href="ctaHref"
        secondary
        :inverted="tone === 'light'"
      >
        {{ ctaText }}
      </CtaButton>
    </div>
  </header>
</template>
