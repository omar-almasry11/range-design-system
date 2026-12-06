<script lang="ts" setup>
/**
 * Body copy in an editorial page: an optional heading over rich text, on
 * the 664px reading measure from 1024px (centred), full width below.
 *
 * - `story`    — story pages: 16px above and below each paragraph, 64px
 *                between heading and copy (16px below 1024px).
 * - `listicle` — the same, with paragraphs spaced below only.
 * - `offer`    — offer pages: as `story`, with a 24px heading gap on
 *                desktop and Contentful's trailing empty paragraphs
 *                collapsed.
 *
 * `measure: 'container'` drops the 664px cap so the block fills its
 * section, for copy that sits alongside images.
 */
export type ProseBlockVariant = 'story' | 'listicle' | 'offer'

withDefaults(
  defineProps<{
    /** Heading over the copy. Rendered as HTML. */
    title?: string
    /** Pre-rendered rich text, e.g. from `renderRichTextWithTargets`. */
    body?: string
    variant?: ProseBlockVariant
    /** `reading` caps the copy at 664px from 1024px; `container` fills the section. */
    measure?: 'reading' | 'container'
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    title: '',
    body: '',
    variant: 'story',
    measure: 'reading',
    headingLevel: 'h2',
  },
)

// The heading gap is 16px up to and including 1024px wide. Contentful ends
// rich text with an empty <p>; on offers it takes no room from 1024px.
const VARIANT: Record<ProseBlockVariant, { inner: string; body: string }> = {
  story: {
    inner: 'gap-sp-m min-[1025px]:gap-sp-2xl',
    body: '[&_p]:mt-sp-m',
  },
  listicle: {
    inner: 'gap-sp-m min-[1025px]:gap-sp-2xl',
    body: '',
  },
  offer: {
    inner: 'gap-sp-m scr-1024:gap-sp-ml scr-1024:text-left',
    body: '[&_p]:mt-sp-m scr-1024:[&_p:empty]:m-0 scr-1024:[&_p:empty]:min-h-0',
  },
}

const MEASURE: Record<'reading' | 'container', string> = {
  reading: 'scr-1024:max-w-article',
  container: 'w-full',
}
</script>

<template>
  <div class="flex w-full flex-col items-center">
    <div
      class="flex flex-col items-center"
      :class="[VARIANT[variant].inner, MEASURE[measure]]"
    >
      <component
        :is="headingLevel"
        v-if="title"
        class="w-full type-heading-2"
        v-html="title"
      />
      <!-- The rich text's paragraphs: 16px below each, and a minimum height
           so an empty one still makes a blank line. -->
      <div
        data-part="body"
        class="w-full type-body-3 whitespace-pre-line [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:mb-sp-m [&_p]:min-h-[2rem]"
        :class="VARIANT[variant].body"
        v-html="body"
      />
    </div>
  </div>
</template>
