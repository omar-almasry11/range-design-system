<template>
  <component
    :is="href ? 'a' : 'div'"
    class="group/book @container inline-flex w-(--book-width) flex-col gap-sp-m text-primary no-underline [--book-depth:14cqw] [--book-radius:3px_6px_6px_3px] perspective-[900px] focus-visible:outline-none"
    :href="href || undefined"
    :style="bookStyle"
  >
    <!-- The book is a size container: the cover's type, depth and spine scale
         with its width in cqw, whatever unit the width was given in. -->
    <!-- The 3D object: cover in front, page block on the right, back behind. -->
    <div
      class="relative aspect-[2/3] w-full transition-transform duration-[250ms] ease-[ease-out] transform-3d group-focus-visible/book:outline-2 group-focus-visible/book:outline-offset-[6px] group-focus-visible/book:outline-primary motion-reduce:transition-none"
      :class="{ [TILT]: href && tilt }"
    >
      <div
        data-part="cover"
        class="book__cover absolute inset-0 flex flex-col overflow-hidden rounded-(--book-radius) bg-(--book-color)"
        :class="VARIANT[resolvedVariant].cover"
      >
        <!-- cover / overlay: the image is the whole cover. -->
        <BaseImage
          v-if="resolvedVariant === 'cover' || resolvedVariant === 'overlay'"
          :image-class="VARIANT[resolvedVariant].coverImage"
          :url="image"
          :alt="imageAlt"
          :width="imageWidth"
          :height="Math.round(imageWidth * BOOK_RATIO)"
          :sizes="imageSizes"
        />

        <!-- Same fade as ImageCard (see there) so white type stays legible. -->
        <div
          v-if="resolvedVariant === 'overlay'"
          data-part="gradient"
          class="absolute inset-0 bg-[linear-gradient(270deg,rgba(255,255,255,0)_-51.98%,rgba(0,0,0,0.6)_100%)]"
          aria-hidden="true"
        />

        <template v-if="resolvedVariant !== 'cover'">
          <!-- stripe: a photo band over a coloured title block. -->
          <div
            v-if="resolvedVariant === 'stripe'"
            data-part="stripe"
            class="relative shrink-0 grow-0 basis-[55%] overflow-hidden"
          >
            <BaseImage
              :image-class="`block size-full object-cover ${IMAGE_HOVER}`"
              :url="image"
              :alt="imageAlt"
              :width="imageWidth"
              :sizes="imageSizes"
            />
          </div>

          <!-- The left padding clears the binding. -->
          <div
            class="flex flex-1 flex-col gap-sp-s py-[12%] pr-[10%] pl-[16%]"
            :class="VARIANT[resolvedVariant].body"
          >
            <span
              v-if="eyebrow"
              data-part="eyebrow"
              class="font-secondary text-[length:max(10px,5.5cqw)] leading-[1.2] font-medium tracking-[0.16em] uppercase"
              :class="VARIANT[resolvedVariant].eyebrow"
              v-html="eyebrow"
            />
            <component
              :is="headingLevel"
              data-part="title"
              class="m-0 font-primary leading-[1.1] font-light wrap-anywhere"
              :class="[
                VARIANT[resolvedVariant].title,
                TITLE_HOVER[headingLevel],
              ]"
              v-html="title"
            />
          </div>
        </template>

        <span
          data-part="binding"
          class="book__binding pointer-events-none absolute inset-y-0 left-0 w-[8%]"
          aria-hidden="true"
        />
        <span
          v-if="textured"
          data-part="texture"
          class="book__texture pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
          aria-hidden="true"
        />
      </div>

      <span
        data-part="pages"
        class="book__pages absolute top-[3px] bottom-[3px] w-(--book-depth)"
        aria-hidden="true"
      />
      <span
        data-part="back"
        class="book__back absolute inset-0 rounded-(--book-radius) bg-(--book-color) brightness-[0.85]"
        aria-hidden="true"
      />
    </div>

    <!-- A full-image cover carries its own artwork, so the title sits under
         the book instead, as the link's text. No Figma frame: the nearest
         styles to the old 20px title and 11px eyebrow (S22). -->
    <div
      v-if="resolvedVariant === 'cover'"
      data-part="caption"
      class="flex flex-col gap-sp-xs"
    >
      <span
        v-if="eyebrow"
        data-part="eyebrow"
        class="type-caption-1 uppercase"
        v-html="eyebrow"
      />
      <component
        :is="headingLevel"
        data-part="title"
        class="m-0 type-heading-4 wrap-anywhere"
        :class="TITLE_HOVER[headingLevel]"
        v-html="title"
      />
    </div>
  </component>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'
import { BOOK_SIZES, type BookSize } from './bookSizes'

/**
 * - `stripe` — photo band on top, eyebrow and title on the cover colour below
 *              (travel guides).
 * - `simple` — title on the cover colour only; also the fallback without an image.
 * - `cover`  — the image is the whole cover (magazine issues); the title is
 *              shown under the book.
 * - `overlay` — the image is the whole cover, with the eyebrow and title set
 *              over it in white (featured travel guide), on the same fade as
 *              ImageCard.
 */
export type BookVariant = 'stripe' | 'simple' | 'cover' | 'overlay'

export type { BookSize } from './bookSizes'

/** Cover colours from the site palette. Any CSS colour also works. */
export type BookTone = 'ink' | 'cream' | 'white'

export interface BookItem {
  /** Rendered as HTML — Contentful names can carry entities. */
  title: string
  href?: string
  image?: string
  imageAlt?: string
  /** Small caps line above the title, e.g. "Travel Guide". HTML. */
  eyebrow?: string
}

// Height ÷ width: the 2:3 of a magazine cover, for every variant.
const BOOK_RATIO = 3 / 2

const TONES: Record<BookTone, { color: string; text: string }> = {
  ink: { color: 'var(--color-primary)', text: 'var(--color-accent)' },
  cream: { color: 'var(--color-accent)', text: 'var(--color-primary)' },
  white: { color: '#fff', text: 'var(--color-primary)' },
}

const props = withDefaults(
  defineProps<
    BookItem & {
      variant?: BookVariant
      /** A palette tone, or any CSS colour for the cover. */
      color?: BookTone | string
      /** Title colour. Defaults to the tone's pairing (or ink on a custom colour). */
      textColor?: string
      /** Named width; `width` overrides it. */
      size?: BookSize
      /**
       * Px number, or any CSS length (e.g. `100%` to fill a grid cell, or
       * `clamp(150px, 20vw, 220px)`). Type and depth scale with it.
       */
      width?: number | string
      /** A subtle paper grain over the cover. */
      textured?: boolean
      /** Linked books turn in 3D on hover and focus. Off keeps them flat. */
      tilt?: boolean
      headingLevel?: 'h2' | 'h3' | 'h4'
      /** `<img sizes>` for the cover image; defaults to the book's width. */
      imageSizes?: string
    }
  >(),
  {
    href: '',
    image: '',
    imageAlt: '',
    eyebrow: '',
    variant: 'stripe',
    color: 'ink',
    textColor: '',
    size: 'md',
    width: undefined,
    textured: false,
    tilt: true,
    headingLevel: 'h3',
    imageSizes: undefined,
  },
)

// Without an image, stripe and cover fall back to the title-only cover.
const resolvedVariant = computed<BookVariant>(() =>
  props.variant !== 'simple' && !props.image ? 'simple' : props.variant,
)

const tone = computed(() => TONES[props.color as BookTone])

const width = computed(() => props.width ?? BOOK_SIZES[props.size])

const imageWidth = computed(() =>
  typeof width.value === 'number' ? width.value : 300,
)

const imageSizes = computed(() => props.imageSizes ?? `${imageWidth.value}px`)

// Linked books turn on hover and focus (the root is the `group/book`).
const TILT =
  'group-hover/book:[transform:rotateY(-20deg)_scale(1.04)_translateX(-6px)] group-focus-visible/book:[transform:rotateY(-20deg)_scale(1.04)_translateX(-6px)]'

// What a linked book does under the pointer, beside turning: the photo dims
// and an `h3` / `h4` title is underlined (an `h2` is not). These were the
// site's global link rules (`a img:hover`, `a h3:hover` in _elements.css);
// the book carries them itself.
const IMAGE_HOVER =
  'transition-[filter] duration-[1s] ease-[ease] in-[a]:hover:brightness-[.6]'

const TITLE_HOVER: Record<'h2' | 'h3' | 'h4', string> = {
  h2: '',
  h3: 'in-[a]:hover:underline in-[a]:hover:decoration-1',
  h4: 'in-[a]:hover:underline in-[a]:hover:decoration-1',
}

// The cover is an illustration: its type scales with the book (cqw), so it
// stays off the type scale. The caption under a `cover` book uses the text
// styles.
const VARIANT: Record<
  BookVariant,
  {
    cover: string
    coverImage: string
    body: string
    eyebrow: string
    title: string
  }
> = {
  stripe: {
    cover: 'text-(color:--book-text)',
    coverImage: '',
    body: 'justify-end',
    eyebrow: '',
    title: 'text-[length:max(16px,11cqw)]',
  },
  simple: {
    cover: 'text-(color:--book-text)',
    coverImage: '',
    body: 'justify-between',
    eyebrow: '',
    title: 'text-[length:max(18px,13cqw)]',
  },
  // The top is pinned so a magazine's masthead stays in. The title is shown
  // under the book, so there is no body.
  cover: {
    cover: 'text-(color:--book-text)',
    coverImage: `block size-full object-cover object-top ${IMAGE_HOVER}`,
    body: '',
    eyebrow: '',
    title: '',
  },
  // Title centred on the photo, eyebrow in the top third, over the same
  // legibility fade as ImageCard.
  overlay: {
    cover: 'text-white',
    coverImage: `block size-full object-cover object-center ${IMAGE_HOVER}`,
    body: 'absolute inset-0 z-1 items-center justify-center bg-transparent text-center',
    eyebrow: 'absolute top-[17%] right-[10%] left-[14%]',
    title: 'text-[length:max(18px,13cqw)]',
  },
}

const bookStyle = computed(() => ({
  '--book-width':
    typeof width.value === 'number' ? `${width.value}px` : width.value,
  '--book-color': tone.value?.color ?? props.color,
  '--book-text': props.textColor || tone.value?.text || 'var(--color-primary)',
}))
</script>

<style scoped>
/* The rules that draw the book as an object: layered shadows, the binding
   and page gradients, the paper grain and the 3D placement of the pages and
   the back. As utilities they would be unreadable; position, size and type
   are in the template. */

.book__cover {
  box-shadow:
    0 1px 2px rgba(2, 6, 23, 0.08),
    0 8px 24px -8px rgba(2, 6, 23, 0.25);
  transform: translateZ(0);
}

/* Light covers need an edge against white sections. */
.book__cover::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px rgba(2, 6, 23, 0.06);
  pointer-events: none;
}

/* The fold where the cover meets the spine. */
.book__binding {
  background:
    linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.16) 30%,
      rgba(255, 255, 255, 0) 50%,
      rgba(255, 255, 255, 0) 75%,
      rgba(255, 255, 255, 0.12) 90%,
      rgba(255, 255, 255, 0) 100%
    ),
    linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.05) 0%,
      rgba(0, 0, 0, 0.1) 12%,
      transparent 30%,
      rgba(0, 0, 0, 0.02) 50%,
      rgba(0, 0, 0, 0.2) 73%,
      rgba(0, 0, 0, 0.35) 75%,
      rgba(0, 0, 0, 0.15) 85%,
      transparent 100%
    );
}

.book__texture {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* The page block, turned to face right; seen when the book tilts. */
.book__pages {
  left: calc(100% - var(--book-depth) / 2 - 3px);
  background: repeating-linear-gradient(
    90deg,
    #fff 0,
    #efefef 1px,
    #fff 3px,
    #d9d9d9 4px
  );
  transform: translateZ(calc(var(--book-depth) / -2)) rotateY(90deg);
}

.book__back {
  box-shadow: 0 12px 28px -10px rgba(2, 6, 23, 0.35);
  transform: translateZ(calc(var(--book-depth) * -1));
}
</style>
