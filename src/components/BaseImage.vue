<template>
  <img
    :src="resolvedSrc"
    :srcset="resolvedSrcset"
    :sizes="effectiveSizes"
    :width="height ? width : undefined"
    :height="height || undefined"
    :alt="imageAlt(alt, url)"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : 'auto'"
    :decoding="priority ? 'sync' : 'async'"
    :class="imageClass"
  />
</template>

<script setup lang="ts">
/**
 * The library's image: an `<img>` that reserves its box, loads lazily unless
 * it is the page's main image, and offers the browser several widths when the
 * host can resize images.
 *
 * It does not know where images come from. Resizing is the host's job,
 * through a loader (see ./image.ts): the Range site provides one for
 * Cloudinary and Contentful; with none, as in Storybook, the file at `url`
 * is loaded as it is.
 */
import { computed, inject } from 'vue'
import {
  IMAGE_LOADER,
  IMAGE_WIDTHS,
  MAX_IMAGE_WIDTH,
  imageAlt,
  staticImageLoader,
  type ImageLoader,
} from './image'

const props = withDefaults(
  defineProps<{
    url?: string
    /** Left empty, a readable form of the file name is used. */
    alt?: string
    /**
     * The `<img sizes>` value: how wide the image is drawn, e.g.
     * "(min-width: 1024px) 33vw, 100vw" or a fixed "290px". It decides which
     * width the browser downloads, so pass it wherever the host can resize.
     * Without it, `width` is taken as a fixed size.
     */
    sizes?: string
    /** Reference width in px: the plain `src`, and the fallback `sizes`. */
    width?: number
    /**
     * With `width`, the ratio of the box the image is drawn in (not of the
     * file): both become attributes, so the page reserves the space before
     * the image arrives.
     */
    height?: number
    /** Passed to the loader: 'auto', 'auto:good', 'auto:best' or a number. */
    quality?: string
    imageClass?: string
    /** The page's main image: loaded eagerly, at high priority. */
    priority?: boolean
    /** Overrides the host's loader for this image. */
    loader?: ImageLoader
  }>(),
  {
    url: '',
    alt: '',
    sizes: undefined,
    width: 800,
    height: undefined,
    quality: 'auto',
    imageClass: '',
    priority: false,
    loader: undefined,
  },
)

const injected = inject(IMAGE_LOADER, staticImageLoader)
const load = (width: number) =>
  (props.loader ?? injected)(props.url, width, props.quality)

// The caller's `sizes`, or the reference width as a fixed length.
const effectiveSizes = computed(() => props.sizes || `${props.width}px`)

// A bare "<n>px" (a fixed slot) needs only a 1x/2x pair; anything relative
// to the viewport gets every width.
function fixedPx(value: string): number | null {
  const match = /^(\d+)px$/.exec(value.trim())
  return match ? Number(match[1]) : null
}

const candidates = computed(() => {
  const px = fixedPx(effectiveSizes.value)
  if (px !== null) {
    const hi = Math.min(MAX_IMAGE_WIDTH, px * 2)
    return hi > px ? [px, hi] : [px]
  }
  return IMAGE_WIDTHS
})

const resolvedSrc = computed(() => {
  if (!props.url) return ''
  return load(Math.min(props.width, MAX_IMAGE_WIDTH)) ?? props.url
})

const resolvedSrcset = computed(() => {
  if (!props.url || load(candidates.value[0]) === null) return undefined
  return candidates.value.map((w) => `${load(w)} ${w}w`).join(', ')
})
</script>
