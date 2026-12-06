<template>
  <section
    v-if="variant === 'spotlight'"
    class="flex w-full justify-center bg-black text-white"
  >
    <!-- Stacked below 765px: copy, actions, image — everything full width.
         From 765px the image takes the right column, and the copy with the
         actions right under it is centred vertically beside it (the empty 1fr
         rows above and below balance it). -->
    <div
      class="grid w-full max-w-[1128px] gap-y-sp-l [grid-template-areas:'copy'_'actions'_'image'] scr-320:px-sp-m scr-320:py-sp-2xl scr-768:grid-cols-[minmax(0,1fr)_auto] scr-768:grid-rows-[1fr_auto_auto_1fr] scr-768:gap-x-sp-3xl scr-768:[grid-template-areas:'._image'_'copy_image'_'actions_image'_'._image'] scr-1024:px-sp-l scr-1024:py-sp-xl"
    >
      <div class="flex w-full flex-col [grid-area:copy] scr-768:max-w-[420px]">
        <p
          v-if="eyebrow"
          data-part="eyebrow"
          class="m-0 type-caption-1 uppercase"
          v-html="eyebrow"
        />
        <!-- No Figma frame (S34): the old 32 / 48px Fields Light title is
             Heading 1, the 18px Light description Subtitle 3. -->
        <component
          :is="headingLevel"
          data-part="title"
          class="m-0 mt-sp-s w-full type-heading-1 scr-768:max-w-[360px]"
          v-html="resolvedTitle"
        />
        <!-- A div, not a <p>: the description is rich text from Contentful. -->
        <div
          v-if="description"
          class="mt-sp-m w-full type-subtitle-3 scr-768:max-w-[340px] [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
          v-html="description"
        />
      </div>

      <!-- ImageCard is a ratio box with no intrinsic width, so the grid sets
           it. -->
      <ImageCard
        class="mt-sp-s w-full [grid-area:image] scr-768:mt-0 scr-768:w-[360px] scr-768:self-center scr-768:justify-self-end"
        variant="portrait"
        eyebrow="Travel Guide"
        :title="guide.name"
        :href="guide.href"
        :image="guide.image"
        :image-alt="guide.imageAlt"
        :heading-level="cardHeadingLevel"
        :image-width="IMAGE_WIDTH"
        image-sizes="(min-width: 765px) 360px, 100vw"
      />

      <div class="flex flex-col gap-sp-m [grid-area:actions] scr-768:flex-row">
        <CtaButton :href="guide.href" inverted>
          {{ resolvedCtaText }}
        </CtaButton>
        <CtaButton
          v-if="allGuidesHref && allGuidesText"
          :href="allGuidesHref"
          secondary
          inverted
        >
          {{ allGuidesText }}
        </CtaButton>
      </div>
    </div>
  </section>

  <RuledPromoLink
    v-else
    :title="resolvedCompactTitle"
    :href="guide.href"
    :image="guide.image"
    :image-alt="guide.imageAlt"
    :heading-level="headingLevel"
  />
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import CtaButton from './CtaButton.vue'
import ImageCard from './ImageCard.vue'
import RuledPromoLink from './RuledPromoLink.vue'

/**
 * - `spotlight` — black band: copy and two actions on the left, the guide as a
 *                 portrait ImageCard (as on the travel guide grids, with a
 *                 "Travel Guide" eyebrow) on the right.
 * - `compact`   — a single ruled row (thumbnail, title, arrow) for use inside
 *                 other pages; this is RuledPromoLink.
 */
export type FeaturedTravelGuideVariant = 'spotlight' | 'compact'

export interface FeaturedTravelGuideItem {
  /** Destination name, e.g. "London". */
  name: string
  /** The guide page, e.g. `/travel-guides/london`. */
  href: string
  /** The guide's card image (any address BaseImage can load). */
  image?: string
  /** Empty by default: the name is already shown with the image. */
  imageAlt?: string
}

// The card's rendered width from 765px (2x for retina); full width below.
const IMAGE_WIDTH = 720

const props = withDefaults(
  defineProps<{
    guide: FeaturedTravelGuideItem
    variant?: FeaturedTravelGuideVariant
    /** spotlight: small caps line above the title. HTML. */
    eyebrow?: string
    /** spotlight: headline. Defaults to "Planning a trip to {name}?". HTML. */
    title?: string
    /** spotlight: supporting copy under the headline. HTML. */
    description?: string
    /** spotlight: label of the guide button. Defaults to "View {name} guide". */
    ctaText?: string
    /** spotlight: second button. Empty text or href hides it. */
    allGuidesText?: string
    allGuidesHref?: string
    /** compact: row title. Defaults to "{name} Travel Guide". */
    compactTitle?: string
    /** The section headline element; the card's title sits one level below. */
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    variant: 'spotlight',
    eyebrow: 'Range Travel Guides',
    title: '',
    description:
      'Where to stay and what to eat, drink, see and do in the world’s greatest destinations.',
    ctaText: '',
    allGuidesText: 'View all guides',
    allGuidesHref: '/travel-guides',
    compactTitle: '',
    headingLevel: 'h2',
  },
)

const resolvedTitle = computed(
  () => props.title || `Planning a trip to ${props.guide.name}?`,
)

const resolvedCtaText = computed(
  () => props.ctaText || `View ${props.guide.name} guide`,
)

const resolvedCompactTitle = computed(
  () => props.compactTitle || `${props.guide.name} Travel Guide`,
)

const cardHeadingLevel = computed(() =>
  props.headingLevel === 'h2' ? 'h3' : 'h4',
)

// spotlight is a full-width black band; the Section around it owns the space
// above and below.
</script>
