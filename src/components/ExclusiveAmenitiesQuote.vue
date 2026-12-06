<script lang="ts" setup>
import { computed } from 'vue'
import ExclusiveAmenitiesCard from './ExclusiveAmenitiesCard.vue'
import FormPanel from './FormPanel.vue'

/**
 * The Ensemble Exclusive amenities beside the "Get your Quote" form, on
 * hotel, cruise line and ship profiles. With no amenities the card is left
 * out and the form sits alone, centred.
 */
const props = withDefaults(
  defineProps<{
    /** Amenity lines; blank entries don't count. */
    amenities?: Array<string | { value?: string }> | null
    /** FormPanel props for the quote form (formId, title, pageUrlField…). */
    form?: Record<string, any>
  }>(),
  {
    amenities: () => [],
    form: () => ({}),
  },
)

const hasAmenities = computed(() =>
  (props.amenities ?? []).some((amenity) =>
    Boolean((typeof amenity === 'string' ? amenity : amenity?.value)?.trim()),
  ),
)
</script>

<template>
  <div
    class="mx-auto grid w-full max-w-[1078px] grid-cols-1 gap-sp-l"
    :class="hasAmenities ? 'scr-1024:grid-cols-2' : 'scr-1024:max-w-[523px]'"
  >
    <!-- No amenities: the form alone, at its usual width, centred. -->
    <ExclusiveAmenitiesCard v-if="hasAmenities" :amenities="amenities ?? []" />
    <FormPanel v-bind="form" />
  </div>
</template>
