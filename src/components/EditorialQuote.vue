<script lang="ts" setup>
/**
 * - `statement` — full-bleed brand-colour band with large white type
 *                 (homepage mission statement).
 * - `pull`      — italic pull quote on the page background, with an optional
 *                 attribution underneath.
 * - `inline`    — in-story content break: large black display type on white,
 *                 capped at 1128px, no vertical padding.
 */
export type EditorialQuoteVariant = 'statement' | 'pull' | 'inline'

withDefaults(
  defineProps<{
    /**
     * The quote as HTML. Contentful rich text should be converted by the
     * caller (`documentToHtmlString`); paragraphs are styled per variant.
     */
    text?: string
    /** Who said it, e.g. "By Range Travel". Shown under the quote. */
    attribution?: string
    variant?: EditorialQuoteVariant
  }>(),
  {
    text: '',
    attribution: '',
    variant: 'pull',
  },
)

// Figma: the homepage statement is Display 4, the in-story quote Heading 1.
// The pull quote has no Figma frame; Body 1 matches its sizes (32 → 52).
//
// Figma homepage Text Block (statement): 120px × 48px on mobile, 160px with
// an 840px measure on desktop. The `!` on the statement's root keeps a
// wrapper from adding space under the band.
const VARIANT: Record<
  EditorialQuoteVariant,
  { root: string; inner: string; text: string }
> = {
  statement: {
    root: 'flex aspect-auto items-center justify-center bg-primary !mb-0 !pb-0',
    inner:
      'flex w-full max-w-sp-scr-1440 items-center justify-center px-sp-xl py-sp-4xl scr-1024:py-sp-5xl',
    text: 'flex w-full justify-center text-center type-display-4 text-white scr-1024:max-w-[840px]',
  },
  pull: {
    root: 'flex aspect-auto flex-col items-center justify-center gap-sp-l',
    inner: 'flex h-auto max-w-sp-scr-1440 items-center justify-center p-0',
    text: 'flex w-full justify-center text-center type-body-1 italic [&_p]:w-3/4 [&_p]:text-primary',
  },
  inline: {
    root: 'flex flex-col items-center gap-sp-2xl bg-white',
    inner: 'flex max-w-sp-scr-1440 items-center justify-center',
    text: 'max-w-inset type-heading-1 text-primary',
  },
}
</script>

<template>
  <figure class="w-full" :class="VARIANT[variant].root">
    <!-- figure/blockquote margins are already zeroed by Tailwind preflight. -->
    <div :class="VARIANT[variant].inner">
      <!-- The statement isn't a quotation, so it isn't a <blockquote>. -->
      <component
        :is="variant === 'statement' ? 'div' : 'blockquote'"
        data-part="text"
        class="[&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:mb-sp-m"
        :class="VARIANT[variant].text"
        v-html="text"
      />
    </div>
    <figcaption v-if="attribution" class="type-caption-1">
      {{ attribution }}
    </figcaption>
  </figure>
</template>
