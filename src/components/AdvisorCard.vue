<script lang="ts" setup>
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'
import PillBadge from './PillBadge.vue'

export interface AdvisorCardItem {
  id: string
  name: string
  href: string
  /** Portrait; shown in greyscale in a circle over the card. */
  image?: string
  /** The advisor's agency, above the name. */
  agency?: string
  /** DynamicIcon names for their specializations (up to four). */
  icons?: string[]
  /** Destination specialties shown as pills (up to four). */
  destinations?: string[]
  /** How many more destinations there are ("+N more"). */
  moreDestinations?: number
}

/**
 * An advisor in the advisors directory: a greyscale portrait over a white
 * card with the agency, the name, specialization icons and destination
 * pills. The whole card links to the advisor's profile.
 */
withDefaults(defineProps<AdvisorCardItem & { headingLevel?: 'h2' | 'h3' }>(), {
  image: '',
  agency: '',
  icons: () => [],
  destinations: () => [],
  moreDestinations: 0,
  headingLevel: 'h2',
})
</script>

<template>
  <a class="flex h-full w-full flex-col text-inherit no-underline" :href="href">
    <img
      v-if="image"
      data-part="portrait"
      class="relative z-[2] m-auto block h-[270px] w-[270px] rounded-brd-round bg-neutral-400 object-cover object-center grayscale transition-[filter] duration-[1s] ease-[ease]"
      :src="image"
      :alt="name"
      loading="lazy"
    />
    <span
      v-else
      data-part="portrait"
      class="relative z-[2] m-auto block h-[270px] w-[270px] rounded-brd-round bg-neutral-400 object-cover object-center grayscale"
      aria-hidden="true"
    />
    <!-- Half the portrait overlaps the card. -->
    <span
      class="relative -mt-[135px] flex w-full flex-grow flex-col items-center gap-sp-ml rounded-brd-sm bg-white px-sp-xl pt-sp-5xl pb-sp-xl shadow-card"
    >
      <span class="flex flex-col items-center">
        <span
          v-if="agency"
          class="mb-sp-s text-center type-caption-1 text-neutral-600"
          >{{ agency }}</span
        >
        <component
          :is="headingLevel"
          class="m-0 text-center type-heading-3 text-primary"
          :class="{
            'hover:underline hover:decoration-1': headingLevel === 'h3',
          }"
          >{{ name }}</component
        >
      </span>
      <span
        v-if="icons.length"
        data-part="icons"
        class="flex justify-between gap-sp-ml"
      >
        <DynamicIcon
          v-for="icon in icons"
          :key="icon"
          class="stroke-[1.5px]"
          :data="{ iconName: icon, iconColor: 'var(--color-primary)' }"
        />
      </span>
      <span
        v-if="destinations.length"
        data-part="destinations"
        class="flex w-[313px] max-w-full flex-wrap content-center items-center justify-center gap-sp-s"
      >
        <PillBadge
          v-for="destination in destinations"
          :key="destination"
          :label="destination"
        />
        <PillBadge
          v-if="moreDestinations"
          :label="`+${moreDestinations} more`"
        />
      </span>
    </span>
  </a>
</template>
