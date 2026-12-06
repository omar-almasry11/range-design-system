<script lang="ts" setup>
import BaseImage from './BaseImage.vue'

/** The creative's media type (Contentful's ad `type`, lower-cased). */
export type AdSlotKind = 'image' | 'vimeo' | 'youtube' | 'video'

/**
 * - `banner`: the default slot — a linked 970×250 leaderboard (300×250 at
 *   540px and below), or a video in a 1365:417 band.
 * - `feature`: a video ad promoted to a grey 1360:725 stage with an
 *   "Advertisement" eyebrow (AdSectionA's `type-a`).
 */
export type AdSlotVariant = 'banner' | 'feature'

const VARIANT: Record<AdSlotVariant, { root: string; stage: string }> = {
  banner: { root: '', stage: 'scr-1024:aspect-1365/417 scr-1024:h-full' },
  // Figma homepage Video Ad (4882:1858): Neutral 200 band, Caption 3 label.
  feature: {
    root: 'bg-neutral-200',
    stage: 'scr-1024:aspect-1360/725 scr-1024:h-auto',
  },
}

withDefaults(
  defineProps<{
    kind: AdSlotKind
    variant?: AdSlotVariant
    /** Click-through for image creatives. */
    href?: string
    /** `image`: the desktop creative (970×250). */
    image?: string
    /** `image`: the ≤540px creative (300×250). Falls back to `image`. */
    mobileImage?: string
    imageAlt?: string
    /**
     * `vimeo` / `youtube`: the full player embed URL (Contentful's
     * `vimeoVideoId` / `youtubeVideoId` fields already hold one).
     * `video`: the MP4 source.
     */
    videoUrl?: string
    /** Caption under a video creative. Rendered as HTML. */
    description?: string
    /** Eyebrow above a video creative. */
    label?: string
  }>(),
  {
    variant: 'banner',
    href: '',
    image: '',
    mobileImage: '',
    imageAlt: '',
    videoUrl: '',
    description: '',
    label: 'Advertisement',
  },
)
</script>

<template>
  <div class="flex w-full justify-center" :class="VARIANT[variant].root">
    <!-- Image creative: one of two sizes, swapped at 576px. -->
    <div v-if="kind === 'image'">
      <a :href="href" class="inline-block w-full max-scr-576:hidden">
        <BaseImage
          image-class="transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
          :url="image"
          :alt="imageAlt"
          :width="970"
          :height="250"
          sizes="970px"
        />
      </a>
      <a :href="href" class="hidden w-full max-scr-576:inline-block">
        <BaseImage
          image-class="transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
          :url="mobileImage || image"
          :alt="imageAlt"
          :width="300"
          :height="250"
          sizes="300px"
        />
      </a>
    </div>

    <div
      v-else
      class="flex h-[332px] w-full max-w-sp-scr-1440 flex-col items-center justify-center py-sp-l"
      :class="VARIANT[variant].stage"
    >
      <p
        v-if="label"
        data-part="label"
        class="mb-sp-m text-center type-caption-3 text-primary uppercase"
      >
        {{ label }}
      </p>

      <div class="relative aspect-video w-full max-w-[854px] bg-black">
        <iframe
          v-if="kind === 'vimeo'"
          class="absolute top-0 left-0 h-full w-full"
          :src="videoUrl"
          :title="label || 'Advertisement'"
          frameborder="0"
          allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;
          "
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        />
        <iframe
          v-else-if="kind === 'youtube'"
          class="absolute top-0 left-0 h-full w-full"
          :src="videoUrl"
          :title="label || 'Advertisement'"
          frameborder="0"
          allow="
            accelerometer;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;
          "
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        />
        <video
          v-else
          class="absolute top-0 left-0 h-full w-full object-cover"
          controls
          playsinline
          muted
          loop
        >
          <source :src="videoUrl" type="video/mp4" />
        </video>
      </div>

      <p
        v-if="description"
        data-part="description"
        class="mt-sp-m max-w-[854px] type-body-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        v-html="description"
      />
    </div>
  </div>
</template>
