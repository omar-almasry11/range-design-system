<script lang="ts" setup>
import { computed, ref } from 'vue'
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'
import { useSingleRowWhenFits } from '../internal/composables/useSingleRowWhenFits'

export interface IconFactItem {
  /** DynamicIcon illustration name, e.g. `currency-illustration`. */
  icon: string
  /** The term ("Currency", "Departure"). Rendered as HTML. */
  label: string
  /**
   * The fact itself. Rendered as HTML so callers can pass line breaks
   * (e.g. a ship name and guest count on two lines).
   */
  value?: string | number
  /** Links the icon and the value, e.g. a ship profile page. */
  href?: string
  /** Sets the value in italics — used for ship names. */
  italic?: boolean
}

/**
 * - `wrap`  — Travel guide fast facts: one centred column below 1024px, then
 *             three to a row (30% each), wrapping.
 * - `fluid` — Ship profile at a glance: a fluid grid of two columns, three
 *             from 1024px.
 * - `fixed` — Cruise line at a glance: fixed 172px tracks, two / three
 *             (640px) / five (1024px) to a row, centred.
 * - `offer` — Offer detail facts: heading-scale labels, one column, two from
 *             461px; optionally collapses onto one row when everything fits.
 */
export type IconFactGridVariant = 'wrap' | 'fluid' | 'fixed' | 'offer'

const props = withDefaults(
  defineProps<{
    items?: IconFactItem[]
    variant?: IconFactGridVariant
    /** Optional eyebrow heading, e.g. "FAST FACTS". Rendered as given. */
    title?: string
    headingLevel?: 'h2' | 'h3'
    /**
     * `offer` only. Lays every fact on a single row whenever they fit at their
     * natural width; otherwise keeps the two-column grid.
     */
    singleRowWhenFits?: boolean
  }>(),
  {
    items: () => [],
    variant: 'wrap',
    title: '',
    headingLevel: 'h2',
    singleRowWhenFits: false,
  },
)

const visibleItems = computed(() =>
  props.items.filter((item) => item && item.label),
)

const isOffer = computed(() => props.variant === 'offer')

// wrap / fluid / fixed share the detail-page "at a glance" item: a square
// icon over a Heading 3 label and a Subtitle 4 value. In `fixed`, an odd last
// fact sits centred under the pair above it.
const VARIANT: Record<
  IconFactGridVariant,
  { list: string; item: string; iconWrap: string; label: string; value: string }
> = {
  wrap: {
    list: 'flex max-w-sp-scr-1440 flex-col flex-wrap items-center gap-sp-m scr-1024:flex-row scr-1024:items-start scr-1024:justify-center',
    item: 'mb-sp-xl h-auto w-7/10 justify-start scr-1024:h-[200px] scr-1024:w-3/10',
    iconWrap: 'mb-sp-s aspect-square scr-1024:mb-sp-m',
    label: '',
    value: 'w-[345px] max-w-full type-subtitle-4',
  },
  fluid: {
    list: 'grid max-w-sp-scr-1440 grid-cols-1 gap-sp-m scr-320:grid-cols-2 scr-1024:grid-cols-3',
    item: 'mb-sp-xl',
    iconWrap: 'mb-sp-s aspect-square size-[75px] scr-1024:mb-sp-m',
    label: '',
    value: 'type-subtitle-4 text-primary scr-1024:w-[284px]',
  },
  fixed: {
    list: 'grid grid-cols-[repeat(2,172px)] justify-center justify-items-center gap-sp-xl px-sp-ml scr-576:grid-cols-[repeat(3,172px)] scr-1024:grid-cols-[repeat(5,172px)]',
    item: 'w-full max-w-[172px] min-w-0 px-sp-s max-scr-576:last:odd:col-span-full scr-1024:min-h-[140px]',
    iconWrap: 'mb-sp-s aspect-square size-[75px] scr-1024:mb-sp-m',
    label: '',
    value:
      'w-full type-subtitle-4 break-words hyphens-auto [word-break:break-word]',
  },
  offer: {
    list: 'grid grid-cols-1 gap-x-sp-3xl gap-y-sp-xl scr-576:grid-cols-2',
    item: 'min-w-[206px] justify-center',
    iconWrap: '',
    label: 'mt-sp-s text-primary',
    value: 'type-subtitle-3 text-primary',
  },
}

// `offer` with all the facts on one row, whenever they fit unwrapped
// (useSingleRowWhenFits decides); otherwise the two-column grid above.
const OFFER_SINGLE_ROW =
  'grid auto-cols-max grid-flow-col grid-cols-none gap-x-sp-l gap-y-sp-xl'

const grid = ref<HTMLElement | null>(null)
// gap and minItemWidth must match OFFER_SINGLE_ROW's column gap and the
// offer item's min width above.
const fitsOneRow = useSingleRowWhenFits(grid, { gap: 32, minItemWidth: 206 })
const isSingleRow = computed(
  () => isOffer.value && props.singleRowWhenFits && fitsOneRow.value,
)
</script>

<template>
  <div v-if="visibleItems.length" class="flex w-full flex-col items-center">
    <component
      :is="headingLevel"
      v-if="title"
      data-part="title"
      class="m-0 mb-sp-xl text-center type-caption-3 scr-1024:mb-sp-2xl"
    >
      {{ title }}
    </component>

    <dl
      ref="grid"
      class="m-0 w-full"
      :class="isSingleRow ? OFFER_SINGLE_ROW : VARIANT[variant].list"
    >
      <div
        v-for="item in visibleItems"
        :key="item.label"
        class="flex flex-col items-center"
        :class="VARIANT[variant].item"
      >
        <component
          :is="item.href ? 'a' : 'span'"
          class="flex items-center justify-center"
          :class="VARIANT[variant].iconWrap"
          v-bind="
            item.href
              ? { href: item.href, tabindex: -1, 'aria-hidden': 'true' }
              : {}
          "
        >
          <DynamicIcon
            aria-hidden="true"
            :data="{ iconName: item.icon, iconColor: 'var(--color-primary)' }"
          />
        </component>
        <!-- Figma ship profile: Heading 3. -->
        <dt
          class="m-0 mb-sp-m text-center type-heading-3"
          :class="VARIANT[variant].label"
          v-html="item.label"
        />
        <dd
          v-if="item.href"
          class="m-0 text-center"
          :class="[VARIANT[variant].value, { italic: item.italic }]"
        >
          <a
            class="underline hover:no-underline [&:not(:has(>*)):hover]:decoration-1"
            :href="item.href"
            v-html="String(item.value ?? '')"
          />
        </dd>
        <dd
          v-else
          class="m-0 text-center [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
          :class="[VARIANT[variant].value, { italic: item.italic }]"
          v-html="String(item.value ?? '')"
        />
      </div>
    </dl>
  </div>
</template>
