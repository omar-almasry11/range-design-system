<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BaseImage from './BaseImage.vue'

export interface GalleryImage {
  url?: string
  alt?: string
  caption?: string
  credits?: string
}

const props = withDefaults(
  defineProps<{
    images?: GalleryImage[]
    label?: string
    autoplay?: boolean
    /** Quiet period after mount before the first advance. */
    autoplayDelay?: number
    /** Gap between advances. Keep this comfortably above --gallery-duration,
     *  or the gallery never rests between dissolves. */
    autoplayInterval?: number
  }>(),
  {
    images: () => [],
    label: 'Image gallery',
    autoplay: false,
    autoplayDelay: 1200,
    autoplayInterval: 3000,
  },
)

const current = ref(0)
const stage = ref<HTMLElement | null>(null)

const total = computed(() => props.images.length)
const hasMultiple = computed(() => total.value > 1)
const activeImage = computed(() => props.images[current.value])

watch(
  () => props.images,
  () => {
    current.value = 0
  },
)

const wrap = (index: number) => (index + total.value) % total.value
const next = () =>
  hasMultiple.value && (current.value = wrap(current.value + 1))
const prev = () =>
  hasMultiple.value && (current.value = wrap(current.value - 1))

// Every slide is stacked, so an unrendered one is the only thing keeping a
// 12-image gallery from fetching all 12 frames up front. Neighbours stay
// mounted so the dissolve never crossfades to an image that hasn't decoded.
const isMounted = (index: number) =>
  index === current.value ||
  index === wrap(current.value + 1) ||
  index === wrap(current.value - 1)

const pad = (value: number) => String(value).padStart(2, '0')

/* ── Autoplay ───────────────────────────────────────────────────────────────
   Advancing on a timer is cheap; advancing while nobody is looking is not.
   This only ticks when the gallery is genuinely on screen in a visible tab,
   and hands control over for good the moment the reader takes it. */

const isOnScreen = ref(false)
const isTabHidden = ref(false)
const isHovered = ref(false)
const isFocused = ref(false)
const readerTookOver = ref(false)
const prefersReducedMotion = ref(false)

// Autoplay calls next()/prev() directly; these are the reader-driven entries.
const goNext = () => {
  readerTookOver.value = true
  next()
}

const goPrev = () => {
  readerTookOver.value = true
  prev()
}

const canAutoplay = computed(
  () =>
    props.autoplay &&
    hasMultiple.value &&
    isOnScreen.value &&
    !isTabHidden.value &&
    !isHovered.value &&
    !isFocused.value &&
    !readerTookOver.value &&
    !prefersReducedMotion.value,
)

let timer: ReturnType<typeof setTimeout> | undefined
let hasAdvancedOnce = false

const stopTimer = () => {
  if (timer) clearTimeout(timer)
  timer = undefined
}

const scheduleAdvance = (delay: number) => {
  stopTimer()
  timer = setTimeout(() => {
    next()
    hasAdvancedOnce = true
    scheduleAdvance(props.autoplayInterval)
  }, delay)
}

watch(canAutoplay, (allowed) => {
  if (!allowed) {
    stopTimer()
    return
  }
  scheduleAdvance(
    hasAdvancedOnce ? props.autoplayInterval : props.autoplayDelay,
  )
})

let observer: IntersectionObserver | undefined
let motionQuery: MediaQueryList | undefined

const onTabVisibilityChange = () => {
  isTabHidden.value = document.hidden
}

const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
  prefersReducedMotion.value = event.matches
}

onMounted(() => {
  if (!props.autoplay) return

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = motionQuery.matches
  motionQuery.addEventListener('change', onMotionPreferenceChange)

  isTabHidden.value = document.hidden
  document.addEventListener('visibilitychange', onTabVisibilityChange)

  observer = new IntersectionObserver(
    (entries) => {
      isOnScreen.value = entries.some((entry) => entry.isIntersecting)
    },
    { threshold: 0.35 },
  )
  if (stage.value) observer.observe(stage.value)
})

onBeforeUnmount(() => {
  stopTimer()
  observer?.disconnect()
  motionQuery?.removeEventListener('change', onMotionPreferenceChange)
  document.removeEventListener('visibilitychange', onTabVisibilityChange)
})

/* ── Grab to change ─────────────────────────────────────────────────────────
   The track follows the pointer, heavily damped and clamped, so the gallery
   resists rather than slides. That resistance is the whole point: it's what
   makes the image feel like an object you're handling. */

const SWIPE_THRESHOLD = 50
// How much of the pointer's travel the image actually takes up.
const DRAG_RESISTANCE = 0.25
// Never exceed the track's bleed, or dragging would expose the stage edge.
const MAX_DRAG = 24
// Travel before a press counts as a drag rather than a click.
const DRAG_ACTIVATION = 4

const dragOffset = ref(0)
const isDragging = ref(false)

let pointerStartX: number | null = null
let capturedPointerId: number | null = null

const trackStyle = computed(() => ({
  transform: `translate3d(${dragOffset.value}px, 0, 0)`,
  transition: isDragging.value ? 'none' : 'transform 420ms var(--gallery-ease)',
}))

const clamp = (value: number) => Math.max(-MAX_DRAG, Math.min(MAX_DRAG, value))

const endDrag = (event?: PointerEvent) => {
  if (capturedPointerId !== null && event) {
    const element = event.currentTarget as HTMLElement | null
    element?.releasePointerCapture?.(capturedPointerId)
  }
  capturedPointerId = null
  isDragging.value = false
  dragOffset.value = 0
  pointerStartX = null
}

const onPointerDown = (event: PointerEvent) => {
  if (!hasMultiple.value) return
  // The arrows are buttons first; grabbing one shouldn't drag the image.
  if ((event.target as Element).closest?.('[data-part="controls"]')) return
  pointerStartX = event.clientX
}

const onPointerMove = (event: PointerEvent) => {
  if (pointerStartX === null) return
  const travelled = event.clientX - pointerStartX

  if (!isDragging.value) {
    if (Math.abs(travelled) < DRAG_ACTIVATION) return
    isDragging.value = true
    // Capture only once this is genuinely a drag. Capturing on pointerdown
    // redirects pointerup to the stage, which swallows clicks on the arrows.
    const element = event.currentTarget as HTMLElement
    element.setPointerCapture?.(event.pointerId)
    capturedPointerId = event.pointerId
  }

  dragOffset.value = clamp(travelled * DRAG_RESISTANCE)
}

const onPointerUp = (event: PointerEvent) => {
  if (pointerStartX === null) return
  const travelled = event.clientX - pointerStartX
  endDrag(event)
  if (Math.abs(travelled) < SWIPE_THRESHOLD) return
  travelled < 0 ? goNext() : goPrev()
}

/* ── Styling ────────────────────────────────────────────────────────────────
   The root sets --gallery-ease, --gallery-duration and --gallery-drift; the
   slides, the arrows, the caption and the track's inline transition read
   them. --gallery-drift is barely-there depth: at 1.01 the settle registers
   without ever reading as a zoom; set it to 1 for a pure cross-dissolve. */

// Slides are stacked and dissolve into each other; the incoming one settles
// from --gallery-drift to 1.
const SLIDE = {
  active: 'z-1 opacity-100 [transform:scale(1)]',
  idle: 'opacity-0 [transform:scale(var(--gallery-drift))]',
}

// The global base-layer `button` rule repaints buttons on hover — a black
// circle from `rounded-full` + `hover:bg-black`, and black text at rest.
// Grey rather than white: the chip stays light on hover, so a white glyph
// loses contrast against it.
const ARROW =
  'group m-0 flex size-10 cursor-pointer items-center justify-center rounded-brd-round border-none font-secondary bg-white/40 p-0 text-black shadow-none transition-[background-color,color] duration-[0.4s,0.6s] ease-[ease] hover:bg-white/80 focus-visible:bg-white/80 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white'

const ARROW_ICON =
  'size-6 transition-transform duration-moderate ease-(--gallery-ease)'

// The caption trails the image rather than moving with it.
const CAPTION = {
  enterActive:
    'transition-[opacity,transform] delay-[160ms] duration-slow ease-(--gallery-ease) motion-reduce:delay-[0ms] motion-reduce:duration-[1ms]',
  enterFrom:
    'opacity-0 [transform:translateY(6px)] motion-reduce:[transform:none]',
  leaveActive:
    'transition-opacity duration-[180ms] ease-[ease] motion-reduce:delay-[0ms] motion-reduce:duration-[1ms]',
  leaveTo: 'opacity-0',
}
</script>

<template>
  <section
    v-if="total"
    class="w-full text-primary [--gallery-drift:1.01] [--gallery-duration:1400ms] [--gallery-ease:var(--ease-expressive)]"
    role="group"
    aria-roledescription="carousel"
    :aria-label="label"
    @keydown.left.prevent="goPrev"
    @keydown.right.prevent="goNext"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    @focusin="isFocused = true"
    @focusout="isFocused = false"
  >
    <!-- A lone image isn't draggable, so it gets none of the affordances.
         Vertical scrolling and pinch-zoom stay native; horizontal is ours. -->
    <div
      ref="stage"
      class="relative aspect-square w-full overflow-hidden scr-768:aspect-[1360/765]"
      :class="[
        { 'touch-pan-y touch-pinch-zoom select-none': hasMultiple },
        hasMultiple && (isDragging ? 'cursor-grabbing' : 'cursor-grab'),
      ]"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="endDrag"
    >
      <!-- Bleeds past the stage so a drag never exposes the edge
           underneath. -->
      <div class="absolute inset-[-2%]" :style="trackStyle">
        <template v-for="(image, index) in images" :key="index">
          <figure
            v-if="isMounted(index)"
            class="absolute inset-0 m-0 transition-[opacity,transform] duration-(--gallery-duration) ease-(--gallery-ease) motion-reduce:[transform:none] motion-reduce:duration-[1ms]"
            :class="index === current ? SLIDE.active : SLIDE.idle"
            :aria-hidden="index !== current"
            role="group"
            aria-roledescription="slide"
            :aria-label="`${index + 1} of ${total}`"
          >
            <!-- -webkit-user-drag: without this the browser's native image
                 drag swallows the gesture and pointerup never lands, so
                 grabbing silently does nothing on desktop. -->
            <BaseImage
              :url="image.url"
              :alt="image.alt"
              image-class="block size-full object-cover object-center [-webkit-user-drag:none]"
              :width="1360"
              :height="765"
              sizes="(min-width: 1440px) 1360px, 100vw"
              :priority="index === 0"
              draggable="false"
            />
          </figure>
        </template>
      </div>

      <div
        v-if="hasMultiple"
        data-part="controls"
        class="absolute right-sp-m bottom-sp-m z-2 flex gap-sp-2xs scr-768:right-[3%] scr-768:bottom-sp-ml scr-768:gap-sp-s"
      >
        <button
          type="button"
          :class="ARROW"
          aria-label="Previous image"
          @click="goPrev"
        >
          <svg
            class="group-hover:[transform:translateX(-2px)]"
            :class="ARROW_ICON"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M19 12H5M5 12l6 6M5 12l6-6"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          :class="ARROW"
          aria-label="Next image"
          @click="goNext"
        >
          <svg
            class="group-hover:[transform:translateX(2px)]"
            :class="ARROW_ICON"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M19 12l-6 6M19 12l-6-6"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>

    <div class="flex items-baseline justify-between gap-sp-l pt-sp-m pr-[2%]">
      <Transition
        mode="out-in"
        :enter-active-class="CAPTION.enterActive"
        :enter-from-class="CAPTION.enterFrom"
        :leave-active-class="CAPTION.leaveActive"
        :leave-to-class="CAPTION.leaveTo"
      >
        <div :key="current">
          <!-- No Figma frame: Subtitle 4 is the caption's 14px Light; the
               credit and counter were 13px (S24). -->
          <p
            v-if="activeImage?.caption"
            class="m-0 type-subtitle-4 text-pretty"
          >
            {{ activeImage.caption }}
          </p>
          <p
            v-if="activeImage?.credits"
            class="mt-sp-2xs mb-0 type-subtitle-4 opacity-60"
          >
            {{ activeImage.credits }}
          </p>
        </div>
      </Transition>

      <!-- Deliberately matches the credit — the counter is a footnote, not a
           display element. tabular-nums keeps it from reflowing as digits
           change width. -->
      <p
        v-if="hasMultiple"
        class="m-0 type-subtitle-4 whitespace-nowrap tabular-nums opacity-60"
      >
        <span>{{ pad(current + 1) }}</span>
        <span class="mx-[0.4em]">/</span>
        <span>{{ pad(total) }}</span>
      </p>
    </div>

    <p class="sr-only" aria-live="polite">
      Image {{ current + 1 }} of {{ total }}
    </p>
  </section>
</template>
