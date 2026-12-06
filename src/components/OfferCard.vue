<script lang="ts" setup>
import { computed } from 'vue'
import { MapPin, Route, Ship } from 'lucide-vue-next'
import BaseImage from './BaseImage.vue'
import BrandLogo from './BrandLogo.vue'
import PillBadge from './PillBadge.vue'

export interface OfferCardItem {
  /** Offer name; the heading links to `href`. */
  name: string
  href: string
  image?: string
  imageAlt?: string
  /** Hotel group, cruise line or tour operator — the eyebrow. */
  partner?: string
  /** Pre-formatted travel window. Rendered as HTML (it can carry entities). */
  dateRange?: string
  /** Pre-joined length, e.g. "7 Nights"; shown as "(7 Nights)" after the dates. */
  duration?: string
  /** Itinerary, e.g. "Miami to Barcelona". */
  route?: string
  /** Ship name. Pass it only for cruise offers. */
  ship?: string
  /** Primary destination name. */
  destination?: string
  /** Listing teaser as trusted HTML (rich text rendered upstream). */
  summaryHtml?: string
  /** Shows the Ensemble Exclusive mark over the image. */
  ensembleExclusive?: boolean
}

export type OfferCardVariant = 'listing' | 'compact'

const props = withDefaults(
  defineProps<
    OfferCardItem & {
      /**
       * `listing` is the /offers and related-offers card: natural-height
       * image, small radius and the circular Exclusive seal. `compact` is the
       * Range Best Awards card: fixed 238px image, 12px radius, the pill
       * Exclusive badge and tighter meta rows.
       */
      variant?: OfferCardVariant
      /** Match the page outline. */
      headingLevel?: 'h2' | 'h3' | 'h4'
    }
  >(),
  {
    image: '',
    imageAlt: '',
    partner: '',
    dateRange: '',
    duration: '',
    route: '',
    ship: '',
    destination: '',
    summaryHtml: '',
    ensembleExclusive: false,
    variant: 'listing',
    headingLevel: 'h3',
  },
)

const meta = computed(() =>
  [
    { key: 'route', icon: Route, text: props.route, italic: false },
    { key: 'ship', icon: Ship, text: props.ship, italic: true },
    { key: 'destination', icon: MapPin, text: props.destination, italic: true },
  ].filter((row) => row.text),
)

const VARIANT: Record<
  OfferCardVariant,
  {
    root: string
    media: string
    imageLink: string
    image: string
    partner: string
    meta: string
  }
> = {
  listing: {
    root: 'rounded-brd-xs',
    media: '',
    imageLink: '',
    image:
      'w-full transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]',
    partner: '',
    // The listing card spaces each row like a top-level block.
    meta: 'gap-sp-ml',
  },
  compact: {
    root: 'rounded-brd-sm',
    media: 'h-[238px] w-full overflow-hidden',
    imageLink: 'h-full',
    image:
      'size-full object-cover transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]',
    partner: 'uppercase',
    meta: '',
  },
}
</script>

<template>
  <article
    class="flex w-full flex-col gap-sp-ml bg-white p-sp-l shadow-card"
    :class="VARIANT[variant].root"
  >
    <div class="relative" :class="VARIANT[variant].media">
      <a
        class="block"
        :class="VARIANT[variant].imageLink"
        :href="href"
        tabindex="-1"
      >
        <BaseImage
          :image-class="VARIANT[variant].image"
          :url="image"
          :alt="imageAlt"
          :width="480"
          sizes="(min-width: 1024px) 30vw, 100vw"
        />
      </a>

      <template v-if="ensembleExclusive">
        <PillBadge
          v-if="variant === 'compact'"
          variant="ensemble-exclusive"
          class="absolute right-sp-sm bottom-sp-sm"
        />
        <!-- The seal hangs off the bottom edge of the image into the copy. -->
        <div
          v-else
          data-part="seal"
          class="absolute right-0 bottom-[-42px] flex items-center justify-center gap-sp-s rounded-brd-m px-sp-ml py-sp-s text-white"
        >
          <BrandLogo mark="ensemble-exclusive-seal" />
        </div>
      </template>
    </div>

    <div class="flex flex-col gap-sp-s">
      <span
        v-if="partner"
        class="type-caption-1 text-neutral-600"
        :class="VARIANT[variant].partner"
      >
        {{ partner }}
      </span>
      <component
        :is="headingLevel"
        data-part="title"
        class="m-0 type-heading-3"
      >
        <a class="hover:underline hover:decoration-1" :href="href">{{
          name
        }}</a>
      </component>
      <p
        v-if="dateRange"
        data-part="dates"
        class="m-0 type-subtitle-3 text-neutral-600"
      >
        <span v-html="dateRange" />
        <span v-if="duration"> ({{ duration }})</span>
      </p>
    </div>

    <div
      v-if="meta.length"
      class="flex flex-col"
      :class="VARIANT[variant].meta"
    >
      <div
        v-for="row in meta"
        :key="row.key"
        data-part="meta-row"
        class="flex items-center gap-sp-s type-subtitle-3"
        :class="{ italic: row.italic }"
      >
        <span
          class="flex size-[42px] shrink-0 items-center justify-center"
          aria-hidden="true"
        >
          <component :is="row.icon" :size="32" />
        </span>
        <p class="m-0">{{ row.text }}</p>
      </div>
    </div>

    <p
      v-if="summaryHtml"
      data-part="summary"
      class="m-0 type-subtitle-3 text-neutral-600 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
      v-html="summaryHtml"
    />
  </article>
</template>
