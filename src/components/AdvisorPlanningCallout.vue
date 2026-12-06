<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { Pause, Play } from 'lucide-vue-next'
import CtaButton from './CtaButton.vue'

export interface CalloutPhrase {
  /** e.g. "Antarctica cruise" — read between "Start planning your" and "with…". */
  text: string
  /**
   * Optional icon after the text. Shown at the text's height whatever the
   * file's size, so it scales with the heading on every screen.
   */
  image?: string | null
}

const props = withDefaults(
  defineProps<{
    /** Plain strings still work (e.g. text with an emoji). */
    phrases?: Array<CalloutPhrase | string>
    ctaText?: string
    ctaHref?: string
    intervalMs?: number
  }>(),
  {
    phrases: () => [
      'Antarctica cruise',
      'family beach vacation',
      'road trip through Tuscany',
      'art-filled city break',
      'Broadway weekend',
    ],
    ctaText: 'Find an advisor',
    ctaHref: '/advisors',
    intervalMs: 4000,
  },
)

const paused = ref(false)
const reducedMotion = ref(false)
const activeIndex = ref(0)
const FALLBACK: CalloutPhrase = { text: 'next trip' }

const displayPhrases = computed<CalloutPhrase[]>(() =>
  props.phrases
    .map((phrase) => (typeof phrase === 'string' ? { text: phrase } : phrase))
    .filter((phrase) => phrase?.text?.trim()),
)
const activePhrase = computed(
  () => displayPhrases.value[activeIndex.value] || FALLBACK,
)
// The invisible copy of the longest phrase reserves the width, so the heading
// doesn't reflow as phrases change; it makes room for an icon if any has one.
const longestPhrase = computed(() =>
  displayPhrases.value.reduce(
    (longest, phrase) =>
      Array.from(phrase.text).length > Array.from(longest.text).length
        ? phrase
        : longest,
    FALLBACK,
  ),
)
const hasImages = computed(() =>
  displayPhrases.value.some((phrase) => phrase.image),
)
let rotationTimer: ReturnType<typeof setTimeout> | undefined
let motionQuery: MediaQueryList | undefined

function stopRotation() {
  if (rotationTimer !== undefined) clearTimeout(rotationTimer)
  rotationTimer = undefined
}

function scheduleRotation() {
  stopRotation()
  if (paused.value || reducedMotion.value || displayPhrases.value.length < 2)
    return

  rotationTimer = setTimeout(
    () => {
      activeIndex.value = (activeIndex.value + 1) % displayPhrases.value.length
      scheduleRotation()
    },
    Math.max(props.intervalMs, 2000),
  )
}

function onMotionChange(event: MediaQueryListEvent) {
  reducedMotion.value = event.matches
}

watch(
  () => [props.phrases, props.intervalMs],
  () => {
    activeIndex.value = 0
    scheduleRotation()
  },
  {
    deep: true,
  },
)
watch([paused, reducedMotion], () => {
  if (reducedMotion.value) activeIndex.value = 0
  scheduleRotation()
})

// The icon is sized by the heading's font size, not the file: 1.15em high,
// square, centred on the text. A large upload is scaled down (the server
// also requests a small rendition); an SVG stays sharp.
// Negative margins keep it from growing its line, so the phrase row keeps
// the heading's line height whether or not the phrase has an icon. The
// margin box sits at -0.02em, which puts the image itself at -0.22em.
const ICON =
  'my-[-0.2em] ml-[0.2em] inline-block size-[1.15em] object-contain align-[-0.02em]'

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = motionQuery.matches
  motionQuery.addEventListener('change', onMotionChange)
  scheduleRotation()
})

onUnmounted(() => {
  stopRotation()
  motionQuery?.removeEventListener('change', onMotionChange)
})
</script>

<template>
  <section
    class="relative w-full text-white"
    aria-label="Plan with an Ensemble travel advisor"
  >
    <!-- Sits on a dark Section (background="dark"), which paints the band and
         owns the gutter and vertical space. -->
    <!-- The same frosted play/pause toggle as AdvisorMatchShowcase, in the
         section's top right corner. -->
    <button
      v-if="displayPhrases.length > 1 && !reducedMotion"
      type="button"
      data-part="toggle"
      class="absolute top-sp-m right-sp-m z-10 flex size-9 cursor-pointer items-center justify-center rounded-brd-round border border-white/70 bg-black/45 p-0 font-secondary text-white backdrop-blur-md transition-colors duration-base hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white focus-visible:outline-solid scr-768:top-sp-l scr-768:right-sp-l [&_svg]:stroke-[1.5px]"
      :aria-label="paused ? 'Play the trip phrases' : 'Pause the trip phrases'"
      @click="paused = !paused"
    >
      <Play v-if="paused" :size="16" aria-hidden="true" />
      <Pause v-else :size="16" aria-hidden="true" />
    </button>
    <div
      class="mx-auto flex max-w-sp-scr-1440 flex-col items-center text-center"
    >
      <!-- No Figma frame (S38): the old 32 / 64 / 72px Fields Light heading is
           Heading 1, then Display 4 from 768px and Display 3 from 1240px. -->
      <h2
        class="m-0 max-w-[1100px] type-heading-1 scr-768:type-display-4 scr-1240:type-display-3"
      >
        Start planning your
        <span class="grid w-full text-center">
          <span class="invisible [grid-area:1/1]" aria-hidden="true"
            >{{ longestPhrase.text
            }}<span v-if="hasImages" data-part="icon-space" :class="ICON"
          /></span>
          <!-- A plain fade with no movement: the old phrase fades out, then
               the new one fades in, in place. -->
          <Transition
            mode="out-in"
            enter-active-class="transition-opacity duration-slow ease-[ease-in-out] motion-reduce:[transition:none]"
            leave-active-class="transition-opacity duration-[350ms] ease-[ease-in-out] motion-reduce:[transition:none]"
            enter-from-class="opacity-0"
            leave-to-class="opacity-0"
          >
            <span
              :key="activeIndex"
              data-part="phrase"
              class="inline-block [grid-area:1/1]"
              aria-hidden="true"
              >{{ activePhrase.text
              }}<img
                v-if="activePhrase.image"
                data-part="icon"
                :class="ICON"
                :src="activePhrase.image"
                alt=""
                width="75"
                height="75"
                decoding="async"
            /></span>
          </Transition>
          <span class="sr-only">next trip</span>
        </span>
        with an Ensemble travel advisor.
      </h2>
      <div class="mt-sp-l flex flex-col items-center gap-sp-m scr-768:mt-sp-xl">
        <CtaButton :href="ctaHref" inverted>{{ ctaText }}</CtaButton>
      </div>
    </div>
  </section>
</template>
