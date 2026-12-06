<script lang="ts" setup>
import { computed, useSlots } from 'vue'
import BreadcrumbTrail, {
  type BreadcrumbTrailItem,
} from './BreadcrumbTrail.vue'
import CtaButton from './CtaButton.vue'
import SectionHeading, {
  type SectionHeadingAlign,
  type SectionHeadingSize,
  type SectionHeadingSubtitleTag,
  type SectionHeadingTitleTag,
} from './SectionHeading.vue'

/**
 * A page section: the page gutter, the content width, the space between
 * sections and an optional heading, from the Figma page layout. Pages are
 * a stack of these, so the spacing is the same everywhere.
 *
 * Spacing: half the section gap above and half below (32px each on mobile,
 * 80px from 1024px), so two sections in a row are a full gap apart (64 /
 * 160px) and a section with a background gets that half as inner padding.
 * `spaceTop` / `spaceBottom` drop one side, e.g. for a section that sits
 * under a full-bleed hero. `rhythm="awards"` is the Range Best Awards
 * pages' layout: 96px between sections (48px each side) and 32px from a
 * heading to its content, at every width.
 *
 * Heading: pass `title` (and the other heading props) for the standard
 * SectionHeading, or use the `heading` slot. Its button shows beside the
 * subtitle on desktop and, on mobile, full width at the end of the section.
 */
export type SectionWidth = 'content' | 'inset' | 'article' | 'full'
export type SectionBackground = 'none' | 'neutral' | 'accent' | 'dark'
/** `page`: a page's first section, clear of the fixed header. */
export type SectionSpace = 'default' | 'none' | 'page'
/** `awards`: the Range Best Awards pages (96px apart, 32px heading gap). */
export type SectionRhythm = 'default' | 'awards'

const props = withDefaults(
  defineProps<{
    /** The outer element. Use `div` for a section inside another. */
    as?: 'section' | 'div' | 'aside' | 'article'
    /**
     * Content width inside the page gutter: `content` 1360px, `inset` 1128px
     * (CTA, newsletter, contact blocks), `article` 664px (story text).
     * `full` drops the gutter and the cap, for edge-to-edge content.
     */
    width?: SectionWidth
    /** Background band, full width. `dark` also turns the heading white. */
    background?: SectionBackground
    spaceTop?: SectionSpace
    spaceBottom?: SectionSpace
    rhythm?: SectionRhythm
    // Heading (see SectionHeading)
    title?: string
    subtitle?: string
    eyebrow?: string
    titleTag?: SectionHeadingTitleTag
    subtitleTag?: SectionHeadingSubtitleTag
    headingSize?: SectionHeadingSize
    headingAlign?: SectionHeadingAlign
    ctaText?: string
    ctaHref?: string
    /**
     * Show the button beside the heading on desktop. Off: only at the end
     * of the section, on mobile (centred headings that have no button on
     * desktop in Figma, e.g. Range Recommends).
     */
    ctaOnDesktop?: boolean
    /**
     * A page's breadcrumbs, above its heading (from 1024px; hidden below,
     * as Figma's mobile pages have none).
     */
    breadcrumbs?: BreadcrumbTrailItem[]
  }>(),
  {
    as: 'section',
    width: 'content',
    background: 'none',
    spaceTop: 'default',
    spaceBottom: 'default',
    rhythm: 'default',
    title: '',
    subtitle: '',
    eyebrow: '',
    titleTag: 'h2',
    subtitleTag: 'p',
    headingSize: 'lg',
    headingAlign: 'start',
    ctaText: '',
    ctaHref: '',
    ctaOnDesktop: true,
    breadcrumbs: () => [],
  },
)

const slots = useSlots()
const hasHeading = computed(
  () => !!(props.title || props.subtitle || props.eyebrow || slots.heading),
)
const hasBreadcrumbs = computed(() => props.breadcrumbs.length > 0)
const hasCta = computed(() => !!props.ctaText && !!props.ctaHref)
const dark = computed(() => props.background === 'dark')

// Half the section gap above and below; `none` drops a side, `page` (top
// only) clears the fixed header instead.
const SPACE_TOP: Record<SectionSpace, string> = {
  default: 'pt-section-half',
  none: 'pt-0',
  page: 'pt-page-top',
}

const SPACE_BOTTOM: Record<SectionSpace, string> = {
  default: 'pb-section-half',
  none: 'pb-0',
  page: 'pb-section-half',
}

const BACKGROUND: Record<SectionBackground, string> = {
  none: '',
  neutral: 'bg-neutral-100',
  accent: 'bg-accent',
  dark: 'bg-primary text-white',
}

// `awards` resets the two spacing tokens for everything inside the section.
const RHYTHM: Record<SectionRhythm, string> = {
  default: '',
  awards: '[--spacing-section-half:3rem] [--spacing-section-header:2rem]',
}

// The cap is the content width plus the gutter on both sides.
const WIDTH: Record<SectionWidth, string> = {
  content:
    'max-w-[calc(var(--container-content)+2*var(--page-gutter))] px-gutter',
  inset: 'max-w-[calc(var(--container-inset)+2*var(--page-gutter))] px-gutter',
  article:
    'max-w-[calc(var(--container-article)+2*var(--page-gutter))] px-gutter',
  full: 'max-w-none px-0',
}
</script>

<template>
  <component
    :is="as"
    class="w-full"
    :class="[
      SPACE_TOP[spaceTop],
      SPACE_BOTTOM[spaceBottom],
      BACKGROUND[background],
      RHYTHM[rhythm],
    ]"
  >
    <!-- Heading, content and mobile button stacked, 32px apart on mobile and
         64px from 1024px (Figma: heading to content). -->
    <div
      data-part="inner"
      class="mx-auto flex w-full flex-col gap-section-header"
      :class="WIDTH[width]"
    >
      <!-- Breadcrumbs and heading form one group, a smaller gap apart. -->
      <div v-if="hasBreadcrumbs && hasHeading" class="flex flex-col gap-sp-l">
        <BreadcrumbTrail :items="breadcrumbs" mobile="hide" />
        <slot name="heading">
          <SectionHeading
            :title="title"
            :subtitle="subtitle"
            :eyebrow="eyebrow"
            :title-tag="titleTag"
            :subtitle-tag="subtitleTag"
            :size="headingSize"
            :align="headingAlign"
            :tone="dark ? 'light' : 'dark'"
            :cta-text="ctaOnDesktop ? ctaText : ''"
            :cta-href="ctaHref"
          />
        </slot>
      </div>
      <slot v-else-if="hasHeading" name="heading">
        <SectionHeading
          :title="title"
          :subtitle="subtitle"
          :eyebrow="eyebrow"
          :title-tag="titleTag"
          :subtitle-tag="subtitleTag"
          :size="headingSize"
          :align="headingAlign"
          :tone="dark ? 'light' : 'dark'"
          :cta-text="ctaOnDesktop ? ctaText : ''"
          :cta-href="ctaHref"
        />
      </slot>
      <!-- One wrapper, so the heading-to-content gap applies once however
           many elements a section puts here. Several blocks in one section
           stack a heading gap apart. -->
      <div
        v-if="$slots.default"
        data-part="body"
        class="flex w-full min-w-0 flex-col gap-section-header"
      >
        <slot />
      </div>
      <!-- Figma's mobile layout: the heading's button at the end, full width. -->
      <CtaButton
        v-if="hasCta"
        data-part="cta"
        class="scr-1024:hidden"
        :href="ctaHref"
        secondary
        full-width
        :inverted="dark"
      >
        {{ ctaText }}
      </CtaButton>
    </div>
  </component>
</template>
