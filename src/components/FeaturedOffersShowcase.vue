<script lang="ts">
// Module scope, so each instance gets its own heading id (Vue 3.4 has no
// useId()).
let uid = 0
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import '@splidejs/vue-splide/css/core'
import { Splide, SplideSlide, SplideTrack } from '@splidejs/vue-splide'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-vue-next'
import BaseImage from './BaseImage.vue'
import ArrowLabel from './ArrowLabel.vue'
import CtaButton from './CtaButton.vue'

export interface FeaturedOffer {
  name: string
  href: string
  image: string
  imageAlt: string
  partner?: string
  /** Shown in full, never shortened. On the site, the offer's Card description. */
  teaser?: string
}

const props = withDefaults(
  defineProps<{
    offers?: FeaturedOffer[]
    title?: string
    intro?: string
    allOffersText?: string
    allOffersHref?: string
    /** Time on each offer while autoplaying, in ms (minimum 3000). */
    interval?: number
  }>(),
  {
    offers: () => [],
    title: 'The latest offers',
    intro: 'Exceptional journeys and thoughtful extras, selected for you.',
    allOffersText: 'Explore all offers',
    allOffersHref: '/offers',
    interval: 6000,
  },
)

const headingId = `featured-offers-showcase-heading-${++uid}`

const hasControls = computed(() => props.offers.length > 1)
const current = ref(0)

const pad = (n: number) => String(n).padStart(2, '0')
const counter = computed(
  () => `${pad(current.value + 1)} / ${pad(props.offers.length)}`,
)

// Splide, as in FeaturedPartnerSlider and AdvisorMatchShowcase: a fade that
// autoplays, pauses on hover and focus, and starts paused when the visitor
// prefers reduced motion (Splide's default `reducedMotion`). It wires the
// buttons below by their `splide__*` classes — prev/next, and the play/pause
// toggle, whose icon it swaps — labels them from `i18n`, adds swipe, and
// announces the new slide to screen readers. Fade slides share one box as
// tall as the tallest offer, so nothing below moves when the slide changes.
const sliderOptions = computed(() => ({
  type: 'fade',
  rewind: true,
  speed: 600,
  easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
  autoplay: hasControls.value,
  interval: Math.max(props.interval, 3000),
  pauseOnHover: true,
  pauseOnFocus: true,
  arrows: hasControls.value,
  pagination: false,
  drag: hasControls.value,
  i18n: {
    prev: 'Previous offer',
    next: 'Next offer',
    // Used by prev/next when they wrap around (`rewind`).
    first: 'Go to the first offer',
    last: 'Go to the last offer',
    play: 'Play the offers slideshow',
    pause: 'Pause the offers slideshow',
  },
}))

// Play/pause and prev/next share one look (as in AwardsCarousel).
const ARROW =
  'flex size-11 cursor-pointer items-center justify-center rounded-brd-round border border-primary bg-transparent p-0 font-secondary text-primary transition-colors duration-base hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:outline-solid motion-reduce:transition-none'

// Splide's `move` hands over the index the slider is heading to.
function onMove(_splide: unknown, index: number) {
  current.value = index
}
</script>

<template>
  <section v-if="offers.length" class="w-full" :aria-labelledby="headingId">
    <!-- Sits on an accent Section (background="accent"), which paints the
         cream band and owns the gutter, width and vertical space. -->
    <div class="w-full">
      <header
        class="mb-sp-xl flex flex-col items-start justify-between gap-sp-l scr-1024:flex-row scr-1024:items-end"
      >
        <div>
          <!-- No Figma frame (S27): the old 32 / 64px Fields Regular is
               Heading 1 on mobile and Display 4 (Light) from 768px. -->
          <h2 :id="headingId" class="m-0 type-heading-1 scr-768:type-display-4">
            {{ title }}
          </h2>
          <p
            v-if="intro"
            data-part="intro"
            class="mt-sp-m mb-0 max-w-[500px] type-subtitle-3"
          >
            {{ intro }}
          </p>
        </div>
        <CtaButton :href="allOffersHref" secondary>{{
          allOffersText
        }}</CtaButton>
      </header>

      <Splide
        :has-track="false"
        :options="sliderOptions"
        aria-label="Featured offers"
        @splide:move="onMove"
      >
        <SplideTrack>
          <!-- Image left, copy right from 1024px; stacked below. Every slide
               fills the slider's height (the tallest offer's), so the card
               never changes size. -->
          <SplideSlide
            v-for="(offer, index) in offers"
            :key="`${offer.href}-${index}`"
            class="flex"
          >
            <!-- One link per slide: Splide resets tabindex on links in the
                 visible slide, so duplicate links can't be kept out of the
                 tab order. The whole card links to the offer instead. -->
            <a
              data-part="feature"
              class="grid w-full grid-rows-[auto_1fr] overflow-hidden rounded-brd-m bg-white text-primary no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary focus-visible:outline-solid scr-1024:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] scr-1024:grid-rows-1"
              :href="offer.href"
            >
              <!-- A fixed frame the image covers, whatever its shape: a
                   portrait photo is cropped rather than stretching the card.
                   From 1024px the frame also stretches to the copy's height
                   when that is taller. -->
              <span
                class="relative block aspect-3/2 overflow-hidden bg-neutral-200 scr-1024:aspect-auto scr-1024:min-h-[480px]"
              >
                <!-- Hovering the card dims the image to 75%, as ImageCard and
                     AdvisorMatchCard do (the global `a img:hover` rule in
                     _elements.css dims to 60%). -->
                <BaseImage
                  image-class="absolute inset-0 size-full object-cover object-center transition-[filter] duration-[1s] ease-[ease] in-[a:hover]:[filter:brightness(75%)]"
                  :url="offer.image"
                  :alt="offer.imageAlt"
                  :width="900"
                  :height="600"
                  sizes="(min-width: 1440px) 820px, (min-width: 1024px) 57vw, 100vw"
                />
              </span>
              <!-- Stacked, the copy sits right under the image and a shorter
                   offer leaves its spare height at the bottom; side by side
                   it is centred. -->
              <span
                class="flex flex-col items-start justify-start px-sp-l py-sp-xl scr-1024:justify-center scr-1024:px-sp-2xl"
              >
                <!-- The partner leads the copy: larger, in the title's colour
                     and a heavier weight than the old 12px grey caption. -->
                <span
                  v-if="offer.partner"
                  data-part="partner"
                  class="mb-sp-m block type-caption-2 text-primary uppercase"
                >
                  {{ offer.partner }}
                </span>
                <!-- Stays plain when hovered: a site with a global `a h3:hover`
                     underline must not reach it. -->
                <h3
                  class="m-0 type-heading-1 [&:hover]:no-underline [&:hover]:decoration-auto"
                >
                  {{ offer.name }}
                </h3>
                <!-- Shown in full, with any line breaks the editor typed. -->
                <span
                  v-if="offer.teaser"
                  class="mt-sp-m block type-subtitle-3 whitespace-pre-line text-neutral-600"
                >
                  {{ offer.teaser }}
                </span>
                <!-- ArrowLabel (sm) brings the type, arrow and nudge; the
                     underline is ours. -->
                <ArrowLabel
                  class="mt-sp-l underline in-[a:hover]:no-underline"
                  text="View this offer"
                />
              </span>
            </a>
          </SplideSlide>
        </SplideTrack>

        <!-- The controls of AwardsCarousel: counter and progress on the left,
             arrows on the right. Outside the slides, so they never move. -->
        <div
          v-if="hasControls"
          data-part="controls"
          class="mt-sp-ml flex items-center justify-between"
        >
          <div class="flex items-center gap-sp-m" aria-hidden="true">
            <p
              data-part="counter"
              class="m-0 type-caption-1 uppercase tabular-nums"
            >
              {{ counter }}
            </p>
            <div class="flex gap-sp-xs">
              <span
                v-for="(offer, index) in offers"
                :key="`${offer.href}-${index}`"
                data-part="bar"
                class="h-0.5 w-7 transition-colors duration-moderate motion-reduce:transition-none"
                :class="index === current ? 'bg-primary' : 'bg-neutral-300'"
              />
            </div>
          </div>

          <!-- Play/pause, then prev/next, all in the arrows' style. -->
          <div class="flex gap-sp-sm">
            <button type="button" class="splide__toggle" :class="ARROW">
              <Pause
                class="splide__toggle__pause"
                :size="20"
                :stroke-width="1.5"
                aria-hidden="true"
              />
              <Play
                class="splide__toggle__play"
                :size="20"
                :stroke-width="1.5"
                aria-hidden="true"
              />
            </button>
            <div class="splide__arrows flex gap-sp-sm">
              <button
                type="button"
                class="splide__arrow splide__arrow--prev"
                :class="ARROW"
              >
                <ChevronLeft
                  :size="24"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                class="splide__arrow splide__arrow--next"
                :class="ARROW"
              >
                <ChevronRight
                  :size="24"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </Splide>
    </div>
  </section>
</template>
