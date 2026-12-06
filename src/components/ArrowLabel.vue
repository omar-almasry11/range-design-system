<template>
  <component
    :is="as === 'span' ? 'span' : 'div'"
    class="inline-flex min-w-0 items-center"
    :class="SIZE[size].root"
  >
    <component
      :is="as"
      data-part="text"
      class="m-0"
      :class="[SIZE[size].text, as === 'h3' ? IN_LINK_UNDERLINE : '']"
    >
      <slot>{{ text }}</slot>
    </component>
    <!-- The nudge is driven by the enclosing link (hover or keyboard focus). -->
    <ArrowRight
      class="shrink-0 transition-transform ease-[ease] motion-reduce:transition-none motion-reduce:in-[a:focus-visible]:translate-x-0 motion-reduce:in-[a:hover]:translate-x-0"
      :class="SIZE[size].arrow"
      aria-hidden="true"
    />
  </component>
</template>

<script lang="ts" setup>
import { ArrowRight } from 'lucide-vue-next'

/**
 * Text followed by a right arrow that nudges forward when the surrounding
 * link is hovered or focused. It is not a link itself: it sits inside the
 * card or row that is (RuledPromoLink, FeaturedOffersShowcase).
 *
 * `size` pairs the type, arrow size and nudge so they can't be mixed:
 * - `sm`: Button Text, 16px arrow, 3px nudge (e.g. "View this offer").
 * - `md`: Button Text, 20px from 768px, 24px → 32px arrow, 4px nudge (the "View ship"
 *   end of a RuledPromoLink row, beside a large title).
 * - `lg`: Heading 2 (24px → 32px), 32px → 48px arrow, 5px nudge (promo rows).
 *
 * The arrow sits next to the text. To push it to the far edge, the parent
 * stretches the label and sets `justify-content: space-between` (as
 * RuledPromoLink does from 768px).
 */
type ArrowLabelSize = 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    /** Label text. The default slot overrides it. */
    text?: string
    size?: ArrowLabelSize
    /** Element for the text; use a heading when the label is the row's title. */
    as?: 'span' | 'h2' | 'h3'
  }>(),
  {
    text: '',
    size: 'sm',
    as: 'span',
  },
)

// An h3 label underlines when it is hovered inside a link.
const IN_LINK_UNDERLINE = 'in-[a]:hover:underline in-[a]:hover:decoration-1'

// Gap, type, arrow size and nudge distance per size.
const SIZE: Record<
  ArrowLabelSize,
  { root: string; text: string; arrow: string }
> = {
  sm: {
    root: 'gap-sp-xs',
    text: 'type-button',
    arrow:
      'size-4 duration-moderate in-[a:hover]:translate-x-[3px] in-[a:focus-visible]:translate-x-[3px]',
  },
  md: {
    root: 'gap-sp-sm',
    text: 'type-button whitespace-nowrap scr-768:text-xl',
    arrow:
      'size-6 scr-768:size-8 duration-[350ms] in-[a:hover]:translate-x-[4px] in-[a:focus-visible]:translate-x-[4px]',
  },
  lg: {
    root: 'gap-sp-m',
    text: 'type-heading-2 text-pretty',
    arrow:
      'size-8 scr-768:size-12 duration-[400ms] in-[a:hover]:translate-x-[5px] in-[a:focus-visible]:translate-x-[5px]',
  },
}
</script>
