<script lang="ts" setup>
import { computed } from 'vue'
import BrandLogo from './BrandLogo.vue'

export type PillBadgeVariant = 'outline' | 'ensemble-exclusive' | 'solid'

const props = withDefaults(
  defineProps<{
    /**
     * - `outline` — grey-outlined tag, e.g. an advisor's destination specialties
     * - `solid` — the same dark pill with only the label, e.g. "Offer"
     * - `ensemble-exclusive` — solid pill with the Ensemble wordmark, for
     *   offers booked through Ensemble
     */
    variant?: PillBadgeVariant
    /**
     * Badge text (or use the default slot). Defaults to "Exclusive" for the
     * `ensemble-exclusive` variant.
     */
    label?: string
  }>(),
  {
    variant: 'outline',
    label: undefined,
  },
)

// Source of the solid pill: OffersPage/components/EnsembleExclusiveBadge.vue
const SOLID = 'rounded-brd-m bg-primary px-sp-ml py-sp-s text-white'

const VARIANT: Record<PillBadgeVariant, string> = {
  // Figma "Pill": 48px tall, 24px each side, Neutral 300 border.
  outline:
    'h-sp-xl rounded-brd-round border border-neutral-300 bg-white px-sp-ml text-primary',
  'ensemble-exclusive': SOLID,
  solid: SOLID,
}

const resolvedLabel = computed(
  () =>
    props.label ?? (props.variant === 'ensemble-exclusive' ? 'Exclusive' : ''),
)
</script>

<template>
  <span
    class="inline-flex items-center justify-center gap-sp-s"
    :class="VARIANT[variant]"
  >
    <BrandLogo
      v-if="variant === 'ensemble-exclusive'"
      mark="ensemble"
      inverted
      class="shrink-0"
    />
    <span data-part="label" class="m-0 type-button">
      <slot>{{ resolvedLabel }}</slot>
    </span>
  </span>
</template>
