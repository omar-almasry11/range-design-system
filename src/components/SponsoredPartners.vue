<script lang="ts" setup>
import FeaturedPartnerSlider, {
  type FeaturedPartnerSlide,
} from './FeaturedPartnerSlider.vue'
import SectionHeading from './SectionHeading.vue'

export interface SponsoredPartnerGroup {
  /** Kicker over each slide, e.g. "Hotel", "Experience", "Cruise". */
  label: string
  slides: FeaturedPartnerSlide[]
}

/**
 * The travel guide's sponsored block: an accent panel with a centred
 * "Sponsored" heading over one partner slider per group, images alternating
 * sides down the stack. Groups without slides are left out.
 */
withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    eyebrow?: string
    groups?: SponsoredPartnerGroup[]
  }>(),
  {
    title: '',
    subtitle: '',
    eyebrow: 'Sponsored',
    groups: () => [],
  },
)
</script>

<template>
  <div
    v-if="groups.some((group) => group.slides.length)"
    class="flex flex-col items-center gap-section-header rounded-brd-ml bg-accent px-sp-m py-sp-xl scr-1024:px-sp-l scr-1024:py-sp-3xl"
  >
    <SectionHeading
      :title="title"
      :subtitle="subtitle"
      :eyebrow="eyebrow"
      size="md"
      align="center"
    />
    <div class="flex w-full flex-col items-center">
      <template v-for="group in groups" :key="group.label">
        <FeaturedPartnerSlider
          v-if="group.slides.length"
          :label="group.label"
          :slides="group.slides"
        />
      </template>
    </div>
  </div>
</template>
