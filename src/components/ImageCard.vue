<template>
  <div
    class="group relative cursor-pointer overflow-hidden bg-neutral-400"
    :class="ASPECT[variant]"
  >
    <!-- The card only owns its aspect ratio; its width comes from the parent.
         Everything is stacked absolutely over the ratio box, so the card
         never depends on its content for height. -->
    <a class="absolute inset-0 block" :href="href">
      <BaseImage
        :image-class="
          [
            'absolute inset-0 size-full object-cover object-center transition-[filter] duration-[1s] ease-[ease]',
            HOVER[variant],
          ].join(' ')
        "
        :url="image"
        :alt="imageAlt"
        :width="imageAttrs.width"
        :height="imageAttrs.height"
        :sizes="imageAttrs.sizes"
      />
      <!-- The fade that keeps the white title legible. It darkens towards the
           left edge (270deg): that is what the site's `.media-text-overlay`
           has always drawn, its winning `background` being the prefixed
           `-webkit-linear-gradient(180deg, …)`, where 180deg points left. -->
      <div
        data-part="gradient"
        class="absolute inset-0 bg-[linear-gradient(270deg,rgba(255,255,255,0)_-51.98%,rgba(0,0,0,0.6)_100%)]"
      ></div>
      <!-- Before the heading, so it reads "Travel Guide, London". Set in the
           top fifth, clear of the centred title. -->
      <span
        v-if="eyebrow"
        data-part="eyebrow"
        class="absolute inset-x-sp-l top-[18%] text-center type-caption-1 text-white uppercase scr-768:type-caption-2"
        v-html="eyebrow"
      />
      <!-- Figma: Heading 2 on the two-up mobile grid, Heading 1 from 768px. -->
      <component
        :is="headingLevel"
        data-part="title"
        class="absolute top-0 flex size-full items-center justify-center px-sp-l text-center type-heading-2 text-white scr-768:type-heading-1"
        :class="TITLE_HOVER[headingLevel]"
        v-html="title"
      />
    </a>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'

export interface ImageCardItem {
  /** Overlay title. Rendered as HTML — Contentful names can carry entities. */
  title: string
  href: string
  image?: string
  imageAlt?: string
  /**
   * A small uppercase line in the top part of the card, above the centred
   * title, e.g. "Travel Guide". Rendered as HTML.
   */
  eyebrow?: string
}

export type ImageCardVariant = 'portrait' | 'landscape' | 'featured'

const props = withDefaults(
  defineProps<
    ImageCardItem & {
      /**
       * `portrait` is 4:5 and `landscape` 664:435, for grids. `featured` is a
       * single 1380:765 hero with a deeper hover dim.
       */
      variant?: ImageCardVariant
      /** Match the page outline; the title is a heading. */
      headingLevel?: 'h2' | 'h3' | 'h4'
      /**
       * Overrides for the rendered slot. The defaults suit a card on its own;
       * a grid passes its own, since the slot width depends on its layout.
       */
      imageWidth?: number
      imageHeight?: number
      imageSizes?: string
    }
  >(),
  {
    image: '',
    imageAlt: '',
    eyebrow: '',
    variant: 'portrait',
    headingLevel: 'h3',
    imageWidth: undefined,
    imageHeight: undefined,
    imageSizes: undefined,
  },
)

const DEFAULT_IMAGE_ATTRS: Record<
  ImageCardVariant,
  { width: number; height?: number; sizes: string }
> = {
  portrait: {
    width: 500,
    sizes: '(min-width: 1440px) 420px, (min-width: 1024px) 28vw, 45vw',
  },
  landscape: {
    width: 700,
    sizes: '(min-width: 1440px) 560px, (min-width: 1024px) 40vw, 100vw',
  },
  featured: {
    width: 1380,
    height: 765,
    sizes: '(min-width: 1440px) 1360px, 100vw',
  },
}

const ASPECT: Record<ImageCardVariant, string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[664/435]',
  featured: 'aspect-[1380/765]',
}

// The image dims while the card is hovered; `featured` dims deeper. These
// are utilities, so on the site they out-rank the global `a img:hover` rule
// (60%) in _elements.css, which sits in the base layer.
const HOVER: Record<ImageCardVariant, string> = {
  portrait: 'group-hover:brightness-75',
  landscape: 'group-hover:brightness-75',
  featured: 'group-hover:brightness-60',
}

// The title stays plain while the card is hovered, as it always has: the
// site's global link rule (_elements.css) underlines an `h3` or `h4` inside
// a link, and the card opted its `h3` out of it but never its `h4`. Both
// are carried here so the card looks the same with or without that rule.
const TITLE_HOVER: Record<'h2' | 'h3' | 'h4', string> = {
  h2: '',
  h3: '[&:hover]:no-underline [&:hover]:decoration-auto',
  h4: 'hover:underline hover:decoration-1',
}

const imageAttrs = computed(() => {
  const defaults = DEFAULT_IMAGE_ATTRS[props.variant]
  return {
    width: props.imageWidth ?? defaults.width,
    height: props.imageHeight ?? defaults.height,
    sizes: props.imageSizes ?? defaults.sizes,
  }
})
</script>
