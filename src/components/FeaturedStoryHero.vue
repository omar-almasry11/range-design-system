<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'

/**
 * `split` is the homepage centre story: a column of the row (58% → 53.53%)
 * with a 728:485 image and centred copy. `wide` is the full-width inner hero:
 * a 1360:765 image with the copy split left/right beneath it.
 */
export type FeaturedStoryHeroVariant = 'split' | 'wide'

export interface FeaturedStoryHeroItem {
  /** Headline. Rendered as HTML — Contentful titles can carry entities. */
  title: string
  /** Story URL. Without it the hero renders as a plain block, not a link. */
  href?: string
  image?: string
  imageAlt?: string
  /** Pre-resolved eyebrow label — a destination, theme or advice name. */
  category?: string
  /** Standfirst. Rendered as HTML. */
  description?: string
  /** Pre-resolved display names; rendered as "By A and B". */
  authors?: string[]
}

const props = withDefaults(
  defineProps<
    FeaturedStoryHeroItem & {
      variant?: FeaturedStoryHeroVariant
      /** Defaults to h2 for `split` and h3 for `wide`, as on the homepage. */
      headingLevel?: 'h2' | 'h3' | 'h4'
      /** Eager-load the image with high fetch priority (it's above the fold). */
      priority?: boolean
    }
  >(),
  {
    href: '',
    image: '',
    imageAlt: '',
    category: '',
    description: '',
    authors: () => [],
    variant: 'split',
    headingLevel: undefined,
    priority: true,
  },
)

// `sizes` has to match the real slot on each variant: it drives the srcset
// pick and, on `wide`, the laid-out width. `split`'s clauses track where the
// homepage row stops growing (the column sits at a flat 685px past 1344px of
// viewport, and at 53.53% / 58% of the padded row below that).
const IMAGE_ATTRS: Record<
  FeaturedStoryHeroVariant,
  { width: number; height: number; sizes: string }
> = {
  split: {
    width: 1456,
    height: 970,
    sizes:
      '(min-width: 1344px) 685px, (min-width: 1240px) 54vw, (min-width: 1024px) 58vw, 100vw',
  },
  wide: {
    width: 1360,
    height: 765,
    sizes: '(min-width: 1440px) 1360px, 100vw',
  },
}

const imageAttrs = computed(() => IMAGE_ATTRS[props.variant])

const heading = computed(
  () => props.headingLevel ?? (props.variant === 'split' ? 'h2' : 'h3'),
)

const namedAuthors = computed(() => props.authors.filter(Boolean))

// Per-variant classes for each part.
//
// split: root pt tracks `restingTop` in RangeHeaderLogoStore.ts and the
// mosaic's own pt: the fixed wordmark's descender only overlaps the image
// while all three move together. The inner 53.53% is the design's 728px over
// its 1360px row, kept as a ratio. Its partner is the 17.06% column in the
// homepage mosaic.
//
// wide: no outer spacing: the Section owns the space above the story. The
// <img> carries width/height attributes (1360x765), so inside a centred flex
// column it would shrink-wrap to 1360px; w-full pins it to the slot. The
// description has no Figma frame; Heading 3 matches its sizes (18 → 24px).
// Inside the link (`href` set) the image dims while it is hovered.
const LINKED_IMAGE =
  'in-[a]:transition-[filter] in-[a]:duration-[1s] in-[a]:ease-[ease] in-[a]:hover:brightness-[.6]'

const VARIANT: Record<
  FeaturedStoryHeroVariant,
  {
    root: string
    inner: string
    media: string
    image: string
    text: string
    group: string
    caption: string
    title: string
    description: string
  }
> = {
  split: {
    root: 'scr-320:mb-sp-ml scr-320:w-full scr-1024:mt-0 scr-1024:mb-0 scr-1024:pt-[7.25rem]',
    inner: 'scr-1024:w-[58%] scr-1240:w-[53.53%]',
    media: 'mb-sp-sm aspect-728/485 bg-neutral-300',
    image: 'object-cover object-center',
    text: 'flex w-full flex-col items-center gap-sp-m',
    group: 'flex h-full w-[94%] flex-col items-center justify-between gap-sp-m',
    caption: 'text-center',
    title: 'text-center scr-1024:w-3/4 scr-1240:w-full',
    description:
      'line-clamp-2 text-center type-subtitle-4 scr-320:w-full scr-1024:w-3/4',
  },
  wide: {
    root: 'max-w-sp-scr-1440 scr-1240:w-full',
    inner: 'scr-1024:w-full scr-1024:gap-sp-xl',
    media: '',
    image: 'w-full scr-320:mb-sp-sm scr-1024:aspect-[1360/765]',
    text: 'flex w-full scr-320:flex-col scr-1024:flex-row scr-1024:justify-between',
    group: 'flex h-full flex-col gap-sp-ml scr-320:w-full scr-1024:w-2/5',
    caption: 'text-left',
    title: 'pb-sp-s text-left capitalize scr-1024:pb-0',
    description: 'line-clamp-3 text-left type-heading-3',
  },
}
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href || undefined"
    class="pointer-events-none flex cursor-pointer justify-center scr-320:relative scr-320:h-auto"
    :class="VARIANT[variant].root"
  >
    <!-- pointer-events: on the homepage the `split` hero shares a grid cell
         with the mosaic, so only its inner column may take the pointer. -->
    <div
      class="pointer-events-auto flex h-full flex-col items-center justify-start scr-320:w-full scr-320:gap-sp-sm"
      :class="VARIANT[variant].inner"
    >
      <div class="w-full overflow-hidden" :class="VARIANT[variant].media">
        <BaseImage
          :image-class="`${VARIANT[variant].image} ${LINKED_IMAGE}`"
          :url="image"
          :alt="imageAlt"
          :width="imageAttrs.width"
          :height="imageAttrs.height"
          :sizes="imageAttrs.sizes"
          :priority="priority"
        />
      </div>

      <div :class="VARIANT[variant].text">
        <div :class="VARIANT[variant].group">
          <span
            v-if="category"
            data-part="category"
            class="type-caption-1 uppercase"
            :class="VARIANT[variant].caption"
          >
            {{ category }}
          </span>
          <!-- Figma homepage hero: Heading 1 title, Subtitle 4 description.
               Hovering the headline underlines it. Explicit here because the
               global `a h3:hover` rule in _elements.css doesn't cover h2. -->
          <component
            :is="heading"
            data-part="title"
            class="type-heading-1 hover:underline hover:decoration-1"
            :class="VARIANT[variant].title"
            v-html="title"
          />
        </div>

        <div :class="VARIANT[variant].group">
          <p
            v-if="description"
            data-part="description"
            :class="VARIANT[variant].description"
            v-html="description"
          />
          <!-- The byline is capitalised; the joiners opt out so "and" stays
               lower-case. -->
          <p
            v-if="namedAuthors.length"
            data-part="byline"
            class="type-caption-1 capitalize"
            :class="VARIANT[variant].caption"
          >
            By
            <template v-for="(name, index) in namedAuthors" :key="index"
              ><span v-if="index > 0" data-part="joiner" class="normal-case">{{
                index === namedAuthors.length - 1 ? ' and ' : ', '
              }}</span
              >{{ name }}</template
            >
          </p>
        </div>
      </div>
    </div>
  </component>
</template>
