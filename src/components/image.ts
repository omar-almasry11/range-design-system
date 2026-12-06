import type { InjectionKey } from 'vue'

/**
 * How the library asks its host for a resized image.
 *
 * `BaseImage` knows nothing about where images are stored. Given an image's
 * address and a width in CSS pixels, a loader returns the address of that
 * image at that width, or `null` when it cannot resize it (a local file, an
 * SVG, another host). With `null` the image is shown as it is, with no
 * `srcset`.
 *
 * The host provides one loader for the whole app:
 *
 *   app.provide(IMAGE_LOADER, myLoader)
 *
 * Without one, every image loads from its own address: what Storybook and a
 * static site want.
 */
export type ImageLoader = (
  url: string,
  width: number,
  quality: string,
) => string | null

export const IMAGE_LOADER: InjectionKey<ImageLoader> = Symbol('image-loader')

/** The default: no resizing service, load the file as given. */
export const staticImageLoader: ImageLoader = () => null

/**
 * The widths offered in `srcset` (CSS px). With `sizes`, the browser picks
 * the smallest that covers the slot at the screen's pixel density. Steps are
 * about 1.25× apart, dense through 380–1000px where most cards land, and
 * stop at 2560.
 */
export const IMAGE_WIDTHS = [
  384, 512, 640, 768, 960, 1200, 1440, 1800, 2200, 2560,
]
export const MAX_IMAGE_WIDTH = 2560

/** The text alternative: the one given, or a readable form of the file name. */
export function imageAlt(alt: string | undefined, url: string): string {
  if (alt?.trim()) return alt
  const name = url
    ?.split('/')
    .pop()
    ?.split('?')[0]
    ?.replace(/\.[^/.]+$/, '')
    ?.replace(/[-_]+/g, ' ')
    ?.trim()
  return name ? name.replace(/\b\w/g, (char) => char.toUpperCase()) : ''
}
