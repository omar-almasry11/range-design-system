<script lang="ts">
// Module scope, so each instance gets its own heading id (Vue 3.4 has no
// useId()).
let uid = 0
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import '@splidejs/vue-splide/css/core'
import { Splide, SplideSlide, SplideTrack } from '@splidejs/vue-splide'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-vue-next'
import CtaButton from './CtaButton.vue'
import MatchCard from './AdvisorMatchCard.vue'
import type { AdvisorMatchCardItem } from './AdvisorMatchCard.vue'

export type { AdvisorMatchAdvisor } from './AdvisorMatchCard.vue'
export type AdvisorMatchCard = AdvisorMatchCardItem
export type AdvisorMatchShowcaseVariant = 'dark' | 'light'

const props = withDefaults(
  defineProps<{
    /** Shown one at a time; with two or more the card cycles through them. */
    cards?: AdvisorMatchCard[]
    heading?: string
    ctaText?: string
    ctaHref?: string
    /** `dark` is a black panel; `light` the cream panel. */
    variant?: AdvisorMatchShowcaseVariant
    /** Milliseconds each card stays before the next fades in (min 3000). */
    interval?: number
  }>(),
  {
    cards: () => [],
    heading: 'Start planning your dream trip with an Ensemble travel advisor',
    ctaText: 'Find your match',
    ctaHref: '/advisors',
    variant: 'dark',
    interval: 5000,
  },
)

const headingId = `advisor-match-showcase-heading-${++uid}`

const visibleCards = computed(() => props.cards.filter((card) => card.image))
const cycles = computed(() => visibleCards.value.length > 1)

// Only the card on screen and the ones either side of it (the next to fade
// in either way) load their images; the rest wait until the slider gets
// near them. Without this, every card's image and photo would download as
// soon as the section scrolls into view, so the cost grows with each
// advisor featured.
const nearby = ref<Set<number>>(new Set())

function markNearby(index: number) {
  const count = visibleCards.value.length
  if (!count) return
  const next = new Set(nearby.value)
  for (const offset of [-1, 0, 1]) next.add((index + offset + count) % count)
  if (next.size !== nearby.value.size) nearby.value = next
}

watch(
  visibleCards,
  () => {
    nearby.value = new Set()
    markNearby(0)
  },
  { immediate: true },
)

function onMove(_splide: unknown, index: number) {
  markNearby(index)
}

// Autoplay only while the section is on screen, so cards (and their images)
// don't cycle past unseen. A pause the visitor chose, or Splide's own for
// reduced motion, is left alone: only a pause made here is undone here.
interface AutoplayControls {
  play(): void
  pause(): void
  isPaused(): boolean
}
const section = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null
let pausedOffscreen = false

function onSliderMounted(splide: {
  Components: { Autoplay?: AutoplayControls }
}) {
  const autoplay = splide.Components.Autoplay
  if (!cycles.value || !autoplay || !section.value) return
  if (typeof IntersectionObserver === 'undefined') return

  observer?.disconnect()
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && !autoplay.isPaused()) {
      autoplay.pause()
      pausedOffscreen = true
    } else if (entry.isIntersecting && pausedOffscreen) {
      autoplay.play()
      pausedOffscreen = false
    }
  })
  observer.observe(section.value)
}

onBeforeUnmount(() => observer?.disconnect())

// The same Splide setup as FeaturedPartnerSlider (fade), plus autoplay.
// Splide pauses on hover and focus, starts paused when the visitor prefers
// reduced motion (its default `reducedMotion`), and wires the buttons below
// by their `splide__*` classes — prev/next, and the play/pause toggle, whose
// icon it swaps — labelling them from `i18n`.
const sliderOptions = computed(() => ({
  type: 'fade',
  rewind: true,
  speed: 900,
  easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
  autoplay: cycles.value,
  interval: Math.max(props.interval, 3000),
  pauseOnHover: true,
  pauseOnFocus: true,
  arrows: cycles.value,
  pagination: false,
  drag: cycles.value,
  i18n: {
    prev: 'Previous advisor',
    next: 'Next advisor',
    // Used by prev/next when they wrap around (`rewind`).
    first: 'Go to the first advisor',
    last: 'Go to the last advisor',
    play: 'Play the advisor slideshow',
    pause: 'Pause the advisor slideshow',
  },
}))

const PANEL: Record<AdvisorMatchShowcaseVariant, string> = {
  dark: 'bg-black text-white',
  light: 'bg-accent text-primary',
}

// What the slider sets on the cards inside it, through AdvisorMatchCard's
// `data-part` hooks. `motion-safe:` because none of it moves for visitors
// who prefer reduced motion.
const SLIDER = [
  // A slow zoom-out while a card is on screen (see SLIDE), so each fade lands
  // on a gently moving image.
  'motion-safe:[&_[data-part=media]]:[transform:scale(1.06)] motion-safe:[&_[data-part=media]]:[transition:transform_6s_cubic-bezier(0.25,1,0.5,1)]',
  // The tag and advisor leave quickly (see SLIDE) and arrive once the new
  // image has mostly faded in, so the two cards' text never overlaps
  // mid-fade.
  'motion-safe:[&_:is([data-part=tag],[data-part=advisor])]:[transition:opacity_var(--transition-duration-slow)_ease_0.45s]',
]

// On each slide; Splide marks the one on screen `is-active`.
const SLIDE = [
  // Splide fades slides with a linear-ish default; match the move easing.
  '[transition-timing-function:cubic-bezier(0.25,1,0.5,1)]!',
  '[&.is-active_[data-part=media]]:[transform:scale(1)]',
  // Only slides Splide has marked inactive once it is running are hidden: the
  // first card's text shows without waiting for a transition, and if Splide
  // never starts, nothing is hidden.
  'in-[.is-initialized]:[&:not(.is-active)_:is([data-part=tag],[data-part=advisor])]:opacity-0 in-[.is-initialized]:[&:not(.is-active)_:is([data-part=tag],[data-part=advisor])]:[transition:opacity_var(--transition-duration-base)_ease]',
]

// Keep the advisor's name clear of the play/pause button.
const SLIDER_WITH_CONTROLS =
  '[&_[data-part=advisor]]:right-[68px] scr-576:[&_[data-part=advisor]]:right-[76px]'

// Prev/next top right, play/pause bottom right, in the same frosted glass
// as the card's tag (AdvisorMatchCard).
const CONTROL =
  'flex size-9 cursor-pointer items-center justify-center rounded-brd-round border border-white/70 bg-black/45 p-0 font-secondary text-white backdrop-blur-md transition-colors duration-base hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white focus-visible:outline-solid [&_svg]:stroke-[1.5px]'
</script>

<template>
  <section
    ref="section"
    data-part="advisor-match-showcase"
    class="w-full"
    :aria-labelledby="headingId"
  >
    <!-- The Section around it owns the gutter and the space above and
         below. -->
    <!-- Stacked below 820px (copy, then a full-width card); side by side from
         820px with the card on the left. 2rem around the card and copy on
         desktop. -->
    <div
      data-part="panel"
      class="mx-auto grid max-w-sp-scr-1240 grid-cols-[minmax(0,1fr)] items-center gap-sp-l overflow-hidden rounded-brd-ml p-sp-m scr-576:gap-sp-l scr-576:p-sp-ml min-[820px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] scr-1024:p-sp-l min-[1050px]:gap-sp-2xl"
      :class="PANEL[variant]"
    >
      <!-- First in the source so the heading is read before the cards; from
           820px the slider is placed on the left, as in the design. -->
      <!-- Side by side, the heading runs to the end of its column, keeping the
           panel's own padding on the right: on desktop that padding is 2rem,
           so no extra is added. -->
      <div
        class="flex flex-col items-start gap-sp-l px-sp-s pt-sp-m scr-576:px-sp-m min-[820px]:pt-0 min-[820px]:pr-sp-ml min-[820px]:pl-0 scr-1024:pr-0"
      >
        <!-- No Figma frame (S27): the old 32 / 48 / 56px Fields Light heading
             is Heading 1 on mobile and Display 4 (48 → 64px) from 768px, as
             in FeaturedOffersShowcase. -->
        <h2
          :id="headingId"
          class="m-0 type-heading-1 text-pretty text-inherit scr-768:type-display-4"
        >
          {{ heading }}
        </h2>
        <CtaButton
          :href="ctaHref"
          :inverted="variant === 'dark'"
          data-part="cta"
        >
          {{ ctaText }}
        </CtaButton>
      </div>

      <Splide
        v-if="visibleCards.length"
        class="relative w-full min-[820px]:order-first"
        :class="[SLIDER, { [SLIDER_WITH_CONTROLS]: cycles }]"
        :has-track="false"
        :options="sliderOptions"
        aria-label="Featured advisors"
        @splide:move="onMove"
        @splide:mounted="onSliderMounted"
      >
        <SplideTrack>
          <SplideSlide
            v-for="(card, index) in visibleCards"
            :key="`${card.tag}-${index}`"
            :class="SLIDE"
          >
            <!-- Full width when stacked: wider than tall on tablets, so the
                 card never outgrows the screen; the design's 11:12 on phones,
                 and square side by side to keep the section compact. -->
            <MatchCard
              v-bind="card"
              class="scr-576:aspect-4/3 min-[820px]:aspect-square"
              :priority="index === 0"
              :defer-images="!nearby.has(index)"
            />
          </SplideSlide>
        </SplideTrack>

        <template v-if="cycles">
          <div
            class="splide__arrows absolute top-sp-m right-sp-m z-10 flex gap-sp-s"
          >
            <button
              type="button"
              class="splide__arrow splide__arrow--prev"
              :class="CONTROL"
            >
              <ChevronLeft :size="18" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="splide__arrow splide__arrow--next"
              :class="CONTROL"
            >
              <ChevronRight :size="18" aria-hidden="true" />
            </button>
          </div>
          <!-- Centred on the 64px avatar: its bottom offset plus
               (64 - 36) / 2. -->
          <button
            type="button"
            class="splide__toggle absolute right-sp-m bottom-[30px] z-10 scr-576:right-sp-ml scr-576:bottom-[38px]"
            :class="CONTROL"
          >
            <Pause
              class="splide__toggle__pause"
              :size="16"
              aria-hidden="true"
            />
            <Play class="splide__toggle__play" :size="16" aria-hidden="true" />
          </button>
        </template>
      </Splide>
    </div>
  </section>
</template>
