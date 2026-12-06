<script lang="ts" setup>
import { computed, useSlots } from 'vue'
import FigureBlock from './FigureBlock.vue'
import EditorialTitle from './EditorialTitle.vue'
import type { EditorialTitleAuthor } from './EditorialTitle.vue'
import ImageGallery from './ImageGallery.vue'
import type { GalleryImage } from './ImageGallery.vue'
import ShareBar from './ShareBar.vue'

export type ArticleOpenerAuthor = EditorialTitleAuthor

export type ArticleOpenerVariant = 'story' | 'listicle' | 'offer'

/**
 * Top-of-page opener for editorial detail pages: the EditorialTitle block
 * plus the page offset, breadcrumbs slot and lead media around it.
 *
 * Layout only between its own parts: the Section around it owns the page
 * gutter, width and the space above and below. Figma's story opener stacks
 * breadcrumbs, title block, image and share bar 64px apart (32px on mobile),
 * the image across the full content width.
 */
const props = withDefaults(
  defineProps<{
    /**
     * `story` — centred title + byline over a full-width image, then a share
     * bar. `listicle` — the same without the share bar, a 64px rhythm at every
     * width and a 32px bottom margin. `offer` — eyebrow + title over an image
     * gallery.
     */
    variant?: ArticleOpenerVariant
    /** The page's h1. Rendered as HTML — Contentful titles carry entities. */
    title: string
    /** Small uppercase line above the title (story `topTitle`, offer location). */
    eyebrow?: string
    /** Standfirst under the title, as HTML. Story / listicle only. */
    description?: string
    /** CSS max-width of the title. Defaults to 860px (story) / 856px (offer). */
    titleMaxWidth?: string
    /** Byline authors, joined with "and". Story / listicle only. */
    authors?: ArticleOpenerAuthor[]
    /** Pre-formatted date shown after the byline, e.g. "March 4, 2025". */
    date?: string
    /**
     * Sponsor for partner-integrated content; renders the stacked
     * "Range x Partner" mark above the eyebrow. Story / listicle only.
     */
    partnerName?: string
    /** Lead image. For `offer`, used when `images` is empty. */
    image?: string
    imageAlt?: string
    /** Caption under the lead image (HTML). Story / listicle only. */
    imageCaption?: string
    /** Credits under the caption (HTML). Story / listicle only. */
    imageCredits?: string
    /** Gallery frames for the `offer` variant. */
    images?: GalleryImage[]
    /** Accessible name of the offer gallery. */
    galleryLabel?: string
  }>(),
  {
    variant: 'story',
    eyebrow: '',
    description: '',
    titleMaxWidth: undefined,
    authors: () => [],
    date: '',
    partnerName: '',
    image: '',
    imageAlt: '',
    imageCaption: '',
    imageCredits: '',
    images: () => [],
    galleryLabel: 'Offer photo gallery',
  },
)

const slots = useSlots()

const galleryImages = computed<GalleryImage[]>(() => {
  if (props.images.length) return props.images
  return props.image ? [{ url: props.image, alt: props.imageAlt }] : []
})
</script>

<template>
  <div v-if="variant === 'offer'" class="flex w-full flex-col items-center">
    <div class="flex w-full flex-col gap-section-header">
      <slot v-if="slots.breadcrumbs" name="breadcrumbs" />

      <EditorialTitle
        variant="offer"
        :title="title"
        :eyebrow="eyebrow"
        :title-max-width="titleMaxWidth"
      />

      <ImageGallery
        v-if="galleryImages.length"
        :images="galleryImages"
        :label="galleryLabel"
      />
    </div>
  </div>

  <div v-else class="flex w-full flex-col items-center gap-section-header">
    <!-- Desktop-only band above the title. It holds the breadcrumbs, and its
         fixed height is the page's top offset even when they're hidden. -->
    <div v-if="slots.breadcrumbs" class="w-full">
      <slot name="breadcrumbs" />
    </div>

    <div class="flex w-full flex-col gap-section-header">
      <EditorialTitle
        variant="story"
        :title="title"
        :eyebrow="eyebrow"
        :description="description"
        :partner-name="partnerName"
        :authors="authors"
        :date="date"
        :title-max-width="titleMaxWidth"
      />

      <!-- The page's lead image: fetched with priority (LCP). -->
      <FigureBlock
        v-if="image"
        class="w-full"
        :image="image"
        :alt="imageAlt"
        :caption="imageCaption"
        :credits="imageCredits"
        :width="1400"
        sizes="(min-width: 1440px) 1360px, 100vw"
        priority
      />
    </div>

    <div v-if="variant === 'story'" data-part="share">
      <ShareBar />
    </div>
  </div>
</template>
