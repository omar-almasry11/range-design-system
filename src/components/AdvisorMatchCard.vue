<script setup lang="ts">
import { ref, watch } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import BaseImage from './BaseImage.vue'

export interface AdvisorMatchAdvisor {
  name: string
  /** The advisor's profile page. The whole card links to it. */
  href: string
  /**
   * Portrait URL. Shown in black and white; initials when missing or when it
   * fails to load (some stored portal paths are broken).
   */
  photo?: string | null
}

export interface AdvisorMatchCardItem {
  /** The specialization, shown as the tag, e.g. "Cruise". */
  tag: string
  image: string
  imageAlt?: string | null
  /**
   * Which part of the image to keep when the card crops it. `top` (default)
   * keeps heads and skylines in frame when a portrait photo is shown in a
   * wide card; use `bottom` for a subject low in the frame.
   */
  imageFocus?: 'top' | 'center' | 'bottom'
  /** Omitted for an image-only card. */
  advisor?: AdvisorMatchAdvisor | null
}

// No Figma frame: kept on the nearest styles (S30). The card owns its 11:12
// ratio; its width comes from the parent. The `after:` gradient on the root
// keeps the white text legible over any image.
const props = withDefaults(
  defineProps<
    AdvisorMatchCardItem & {
      /** Load the image eagerly, e.g. for the first card of a slider. */
      priority?: boolean
      /**
       * Leave the image and photo out for now, e.g. for a slider card that
       * isn't next to be shown; the card keeps its size and text.
       */
      deferImages?: boolean
    }
  >(),
  {
    imageAlt: '',
    imageFocus: 'top',
    advisor: null,
    priority: false,
    deferImages: false,
  },
)

// A stored path that doesn't load (404, empty file name) shows the initials
// instead of a broken image. Reset when the card gets a different photo.
const photoFailed = ref(false)
watch(
  () => props.advisor?.photo,
  () => {
    photoFailed.value = false
  },
)

// The crop keeps the focus edge in frame, and zooms (hover here, the
// slider's slow zoom in AdvisorMatchShowcase) grow away from it, so that
// edge is never cut.
const FOCUS: Record<
  NonNullable<AdvisorMatchCardItem['imageFocus']>,
  { media: string; image: string }
> = {
  top: { media: 'origin-top', image: 'origin-top object-top' },
  center: { media: 'origin-center', image: 'origin-center object-center' },
  bottom: { media: 'origin-bottom', image: 'origin-bottom object-bottom' },
}

const IMAGE =
  'absolute inset-0 size-full object-cover [transition:transform_0.6s_ease,filter_1s] in-[a:hover]:[filter:brightness(75%)] in-[a:hover]:[transform:scale(1.04)] motion-reduce:[transition:none] motion-reduce:in-[a:hover]:[transform:none]'

// The photo, the empty circle while it is deferred, and the initials.
// Color when the card is hovered, not only the avatar.
const AVATAR =
  'size-16 shrink-0 rounded-brd-round bg-white object-cover grayscale transition-[filter] duration-[1s] ease-[ease] in-[a:hover]:filter-none motion-reduce:transition-none'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}
</script>

<template>
  <component
    :is="advisor ? 'a' : 'div'"
    :href="advisor?.href"
    data-part="card"
    class="relative block aspect-11/12 overflow-hidden rounded-brd-m bg-neutral-600 text-white no-underline after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-1/2 after:bg-linear-to-t after:from-black/70 after:to-transparent after:content-['']"
    :class="{
      'cursor-pointer hover:no-underline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white focus-visible:outline-solid':
        advisor,
    }"
  >
    <!-- A card with an advisor links to their profile; an image-only card is
         not a link. Comments stay inside the root: one before it makes the
         template a fragment in development, which drops fallthrough attrs. -->
    <!-- The wrapper is what a slider animates (see AdvisorMatchShowcase); the
         image itself handles the hover. Inside a link the image is
         decorative — the tag and name say where it goes — so aria-hidden
         rather than alt="", which BaseImage would replace with a name
         derived from the file. -->
    <span
      data-part="media"
      class="absolute inset-0 block"
      :class="FOCUS[imageFocus].media"
    >
      <!-- Keep `filter 1s` (same as ImageCard / global `a img`): a
           transform-only transition would reset it. Hovering a linked card
           dims the image to 75% (the global `a img:hover` rule in
           _elements.css dims to 60%). -->
      <BaseImage
        v-if="!deferImages"
        data-part="image"
        :image-class="[IMAGE, FOCUS[imageFocus].image].join(' ')"
        :url="image"
        :alt="imageAlt || ''"
        :aria-hidden="advisor ? 'true' : undefined"
        :width="720"
        :height="785"
        sizes="(min-width: 1240px) 470px, (min-width: 820px) 40vw, 100vw"
        :priority="priority"
      />
    </span>
    <!-- Frosted glass dark enough for white text on any image, bright skies
         and interiors included. AdvisorMatchShowcase's slider buttons use the
         same treatment. -->
    <span
      data-part="tag"
      class="absolute top-sp-m left-sp-m z-10 rounded-brd-round border border-white/70 bg-black/45 px-sp-m py-sp-xs type-caption-1 text-white uppercase backdrop-blur-md"
      >{{ tag }}</span
    >
    <span
      v-if="advisor"
      data-part="advisor"
      class="absolute inset-x-sp-m bottom-sp-m z-10 flex items-center gap-sp-m scr-576:inset-x-sp-ml scr-576:bottom-sp-ml"
    >
      <img
        v-if="advisor.photo && !photoFailed && !deferImages"
        data-part="avatar"
        :class="AVATAR"
        :src="advisor.photo"
        alt=""
        width="64"
        height="64"
        loading="lazy"
        decoding="async"
        @error="photoFailed = true"
      />
      <!-- Deferred: an empty circle where the photo will go. -->
      <span
        v-else-if="advisor.photo && !photoFailed"
        data-part="avatar"
        :class="AVATAR"
        aria-hidden="true"
      />
      <span
        v-else
        data-part="avatar"
        class="flex items-center justify-center type-caption-2 text-primary"
        :class="AVATAR"
        aria-hidden="true"
        >{{ initials(advisor.name) }}</span
      >
      <span class="flex min-w-0 flex-col gap-sp-2xs">
        <span data-part="name" class="type-caption-1 leading-body uppercase">{{
          advisor.name
        }}</span>
        <!-- Tells visitors the card opens the advisor's profile. -->
        <span
          data-part="view"
          class="inline-flex items-center gap-sp-xs type-subtitle-4 text-white/90 in-[a:hover]:text-white in-[a:hover]:underline in-[a:hover]:underline-offset-4"
        >
          View profile
          <ArrowRight
            class="shrink-0 transition-transform duration-moderate ease-[ease] in-[a:hover]:[transform:translateX(3px)] motion-reduce:transition-none motion-reduce:in-[a:hover]:[transform:none]"
            :size="14"
            aria-hidden="true"
          />
        </span>
      </span>
    </span>
  </component>
</template>
