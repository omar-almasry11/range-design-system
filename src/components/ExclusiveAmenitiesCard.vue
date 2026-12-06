<script lang="ts" setup>
import { computed } from 'vue'
import EnsembleExclusiveCircularLogo from '../internal/EnsembleExclusiveCircularLogo.vue'

/**
 * The green Ensemble Exclusive card. Several amenities show as a list split
 * by thin rules (`dividers: false` drops the rules). A single amenity is
 * shown as a sentence, with no rules, for profiles that only have one line.
 */
const props = withDefaults(
  defineProps<{
    /** Strings, or hotel-style `{ value }` objects from Contentful. */
    amenities?: Array<string | { value?: string }>
    title?: string
    /** Rules between list items. */
    dividers?: boolean
  }>(),
  {
    amenities: () => [],
    title: 'Get Exclusive Amenities When You Book Through Ensemble',
    dividers: true,
  },
)

const normalizedAmenities = computed(() =>
  props.amenities
    .map((amenity) => (typeof amenity === 'string' ? amenity : amenity?.value))
    .map((amenity) => amenity?.trim())
    .filter((amenity): amenity is string => Boolean(amenity)),
)
</script>

<template>
  <section
    class="flex w-full flex-col justify-center gap-sp-ml rounded-brd-m bg-[#175952] px-sp-l py-sp-xl text-white scr-1024:gap-sp-l scr-1024:p-sp-2xl"
  >
    <!-- Figma: hotel directory CTA Card (9572:5977). The green is a plain
         fill there, not a library colour (S23). -->
    <div class="flex flex-col items-start gap-sp-ml">
      <EnsembleExclusiveCircularLogo
        class="h-24 shrink-0 grow-0 basis-24 scr-1024:h-[90px] scr-1024:basis-[90px]"
        aria-hidden="true"
      />
      <h2 class="m-0 type-heading-2">{{ title }}</h2>
    </div>
    <p
      v-if="normalizedAmenities.length === 1"
      data-part="sentence"
      class="m-0 list-none p-0 type-body-3"
    >
      {{ normalizedAmenities[0] }}
    </p>
    <ul
      v-else-if="normalizedAmenities.length"
      class="m-0 list-none p-0 type-body-3"
    >
      <!-- No rules: tighter rows, so the list still reads as one block. -->
      <li
        v-for="amenity in normalizedAmenities"
        :key="amenity"
        :class="
          dividers
            ? 'border-b border-white/35 py-sp-m last:border-b-0'
            : 'py-sp-xs'
        "
      >
        {{ amenity }}
      </li>
    </ul>
  </section>
</template>
