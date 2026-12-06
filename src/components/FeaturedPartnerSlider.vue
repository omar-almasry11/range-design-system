<script lang="ts" setup>
import '@splidejs/vue-splide/css'
import { Splide, SplideSlide } from '@splidejs/vue-splide'
import BaseImage from './BaseImage.vue'

export interface FeaturedPartnerSlide {
  /** Rendered as HTML — Contentful titles can carry entities. */
  title: string
  href: string
  image?: string
  imageAlt?: string
  /** Trusted HTML (rich text rendered upstream). */
  descriptionHtml?: string
}

withDefaults(
  defineProps<{
    slides?: FeaturedPartnerSlide[]
    /** Kicker over every slide, e.g. "Hotel", "Experience" or "Cruise". */
    label?: string
    /**
     * Which side the image sits on from 1024px. `alternate` flips every
     * second slider in a stack (image right, left, right…), the way the
     * travel guide sponsored block reads.
     */
    imagePosition?: 'alternate' | 'right' | 'left'
  }>(),
  {
    slides: () => [],
    label: '',
    imagePosition: 'alternate',
  },
)

// The row is reversed (image left) from 1024px. A stack of sliders is divided
// by rules (the last one has none); `alternate` reverses every second one.
const IMAGE_SIDE = {
  right: '',
  left: 'scr-1024:flex-row-reverse',
  alternate: 'scr-1024:group-even/slider:flex-row-reverse',
}

// Splide's default chevron swapped for the site's long arrow. Splide writes
// the arrow buttons and its stylesheet draws them; the `[&_button…]` classes
// on the root are what the site's global `button` rule (_elements.css) still
// gave them: font, text colour (white on hover) and the icon's stroke width.
const SLIDER_OPTIONS = {
  type: 'fade',
  pagination: false,
  arrowPath:
    'm 20,4 a 2,2 0 0 1 1.414062,0.5859376 l 14,14.0000004 a 2.0002,2.0002 0 0 1 0.09375,0.125 2,2 0 0 1 0.183594,0.257812 2.0002,2.0002 0 0 1 0.136719,0.269532 2,2 0 0 1 0.09766,0.296874 2.0002,2.0002 0 0 1 0.05078,0.316406 A 2,2 0 0 1 36,20 a 2,2 0 0 1 -0.02344,0.148438 2.0002,2.0002 0 0 1 -0.05078,0.316406 2,2 0 0 1 -0.09766,0.296874 2.0002,2.0002 0 0 1 -0.136719,0.269532 2,2 0 0 1 -0.183594,0.257812 2.0002,2.0002 0 0 1 -0.09375,0.125 l -14,14 a 2,2 0 0 1 -2.828124,0 2,2 0 0 1 0,-2.828124 L 29.171875,22 H 6 A 2,2 0 0 1 4,20 2,2 0 0 1 6,18 H 29.171875 L 18.585938,7.4140624 a 2,2 0 0 1 0,-2.8281248 A 2,2 0 0 1 20,4 Z',
}
</script>

<template>
  <Splide
    v-if="slides.length"
    class="group/slider flex w-[calc(100%-32px)] max-w-sp-scr-1440 items-center border-b border-b-primary last:border-b-0 scr-1024:w-[calc(100%-144px)] [&_button]:font-secondary [&_button]:text-black [&_button_svg]:stroke-[1.5px] [&_button:hover]:text-white"
    :options="SLIDER_OPTIONS"
    :aria-label="label || undefined"
  >
    <SplideSlide v-for="(slide, index) in slides" :key="slide.href">
      <div
        data-part="slide"
        class="flex flex-col justify-between pt-0 pb-sp-3xl scr-1024:mx-sp-2xl scr-1024:flex-row scr-1024:pb-[60px]"
        :class="IMAGE_SIDE[imagePosition]"
      >
        <div
          class="flex w-full flex-col justify-center gap-sp-m pb-sp-m scr-1024:w-[39%]"
        >
          <p v-if="label" data-part="label" class="m-0 type-caption-2">
            {{ label }}
          </p>
          <a :href="slide.href">
            <h3
              data-part="title"
              class="m-0 type-heading-1 text-primary hover:underline hover:decoration-1"
              v-html="slide.title"
            />
          </a>
          <!-- Same destination as the title; kept out of the tab order so
               keyboard users meet one stop per slide. -->
          <a v-if="slide.descriptionHtml" :href="slide.href" tabindex="-1">
            <div
              class="type-subtitle-3 [&_p]:m-0"
              v-html="slide.descriptionHtml"
            />
          </a>
        </div>

        <div
          class="flex w-full flex-col justify-center overflow-hidden scr-1024:aspect-688/529 scr-1024:w-[60%]"
        >
          <!-- The image sits flush right at 90% width on desktop, full width
               below. -->
          <a
            class="block text-left scr-1024:text-right"
            :href="slide.href"
            tabindex="-1"
            aria-hidden="true"
          >
            <BaseImage
              image-class="inline-block w-full object-cover scr-1024:w-[90%] transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
              :url="slide.image"
              :alt="slide.imageAlt"
              :width="688"
              :height="529"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </a>
          <p
            data-part="counter"
            class="mt-sp-m mb-0 w-full text-left type-caption-1 scr-1024:text-right"
          >
            {{ index + 1 }} of {{ slides.length }}
          </p>
        </div>
      </div>
    </SplideSlide>
  </Splide>
</template>
