<script lang="ts" setup>
/**
 * `standard` is the centred excerpt under the ship, cruise-line and
 * travel-guide heroes (Figma Body 3, Body 2 from 1024px). `lead` is the larger standfirst under the hotel
 * hero, capped at an 860px measure.
 */
export type HeroExcerptVariant = 'standard' | 'lead'

withDefaults(
  defineProps<{
    /**
     * Pre-rendered rich text, e.g. the output of `renderRichTextWithTargets`.
     * The caller owns the markup; nothing renders when it is empty.
     */
    html?: string
    variant?: HeroExcerptVariant
  }>(),
  {
    html: '',
    variant: 'standard',
  },
)

// `lead` has no Figma frame (S37): the old 22 / 24px Light lead is Subtitle 3
// on phones and Body 3 from 768px.
const BODY: Record<HeroExcerptVariant, string> = {
  standard: 'type-body-3 scr-320:w-full scr-1024:w-4/5 scr-1024:type-body-2',
  lead: 'w-full type-subtitle-3 scr-768:w-[min(100%-var(--spacing-sp-l),860px)] scr-768:type-body-3 [&_p]:m-0',
}
</script>

<template>
  <div v-if="html" class="flex w-full justify-center">
    <!-- A div, not a p: the rich text arrives wrapped in its own <p>s. -->
    <div
      data-part="body"
      class="text-center break-words [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
      :class="BODY[variant]"
      v-html="html"
    />
  </div>
</template>
