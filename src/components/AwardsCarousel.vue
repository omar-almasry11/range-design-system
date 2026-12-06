<script lang="ts" setup>
import { computed, getCurrentInstance, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import BaseImage from './BaseImage.vue'
import AwardList from './AwardList.vue'
import NewTabIndicator from './NewTabIndicator.vue'
import type { FeaturedAward } from './awards.types'

const props = withDefaults(
  defineProps<{
    slides?: FeaturedAward[]
    /** Pass true when the carousel sits above the fold — it drives LCP priority. */
    priority?: boolean
  }>(),
  {
    slides: () => [],
    priority: false,
  },
)

const uid = getCurrentInstance()?.uid ?? Date.now()
const current = ref(0)

const hasControls = computed(() => props.slides.length > 1)

// Each slide shows its own image; a slide without one borrows the first
// slide's that has one, so the layout never loses its media column.
const fallbackImage = computed(() => props.slides.find((item) => item.imageUrl))
const slideImages = computed(() =>
  fallbackImage.value
    ? props.slides.map((item) => (item.imageUrl ? item : fallbackImage.value!))
    : [],
)

const pad = (n: number) => String(n).padStart(2, '0')
const counter = computed(
  () => `${pad(current.value + 1)} / ${pad(props.slides.length)}`,
)

const eyebrow = (item: FeaturedAward) =>
  [item.awardLevel, item.year].filter(Boolean).join(' · ')

function go(step: number) {
  const count = props.slides.length
  current.value = (current.value + step + count) % count
}

// Horizontal swipe on touch screens; vertical drags are left to the page.
let touchStartX = 0
let touchStartY = 0

function onTouchStart(event: TouchEvent) {
  touchStartX = event.touches[0].clientX
  touchStartY = event.touches[0].clientY
}

function onTouchEnd(event: TouchEvent) {
  if (!hasControls.value) return

  const dx = event.changedTouches[0].clientX - touchStartX
  const dy = event.changedTouches[0].clientY - touchStartY

  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
    go(dx < 0 ? 1 : -1)
  }
}

// The outgoing slide fades out, then the incoming one fades in.
const COPY = {
  active:
    'visible opacity-100 transition-opacity delay-150 duration-fast ease-[ease]',
  inactive:
    'invisible opacity-0 transition-[opacity,visibility] delay-[0s,150ms] duration-[var(--transition-duration-fast),0s] ease-[ease,linear]',
}

// The incoming image fades in over the outgoing one, which stays fully
// visible underneath until the fade ends, so the page never shows through.
const FRAME = {
  active:
    'visible z-1 opacity-100 transition-opacity duration-moderate ease-[ease]',
  inactive:
    'invisible opacity-0 transition-[opacity,visibility] delay-300 duration-0 ease-linear',
}

const ARROW =
  'flex size-11 cursor-pointer items-center justify-center rounded-brd-round border border-primary bg-transparent p-0 font-secondary text-primary transition-colors duration-base hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
</script>

<template>
  <section
    v-if="slides.length"
    class="flex w-full flex-col items-stretch gap-sp-ml border-t border-neutral-300 py-sp-xl text-primary scr-768:flex-row scr-768:items-center scr-768:gap-sp-l scr-768:py-sp-2xl scr-1024:gap-sp-2xl"
    :aria-roledescription="hasControls ? 'carousel' : undefined"
    aria-label="Featured awards"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- Copy and controls on the left, image on the right, centred on each
         other; stacked (image, copy, controls) on mobile. The controls sit
         outside the slides so they stay put between them. No Figma text
         styles: kept on the nearest classes (see S17). -->
    <div class="flex min-w-0 flex-1 flex-col gap-sp-l scr-768:gap-sp-xl">
      <!-- Every slide sits in the same grid cell, so the block is always as
           tall as the longest one and nothing moves when the slide changes. -->
      <div :id="`awards-carousel-${uid}-slides`" class="grid">
        <div
          v-for="(item, index) in slides"
          :key="item.id"
          data-part="copy"
          class="col-start-1 row-start-1 flex flex-col gap-sp-ml motion-reduce:transition-none scr-768:gap-sp-l"
          :class="index === current ? COPY.active : COPY.inactive"
          :role="hasControls ? 'group' : undefined"
          :aria-roledescription="hasControls ? 'slide' : undefined"
          :aria-label="
            hasControls ? `${index + 1} of ${slides.length}` : undefined
          "
          :aria-hidden="index !== current ? 'true' : undefined"
          :inert="index !== current || undefined"
        >
          <div class="flex flex-col gap-sp-m">
            <p
              v-if="eyebrow(item)"
              data-part="eyebrow"
              class="m-0 type-caption-1 uppercase"
            >
              {{ eyebrow(item) }}
            </p>
            <h2
              class="m-0 type-heading-2 text-balance"
              :class="
                fallbackImage
                  ? 'scr-768:max-w-[354px]'
                  : 'scr-768:max-w-[727px]'
              "
            >
              <a
                v-if="item.link"
                :href="item.link"
                class="text-inherit underline decoration-1 hover:no-underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ item.title }}<NewTabIndicator size="heading" />
              </a>
              <template v-else>{{ item.title }}</template>
            </h2>
          </div>

          <AwardList :awards="item.awards" variant="compact" />
        </div>
      </div>

      <div
        v-if="hasControls"
        data-part="controls"
        class="flex items-center justify-between"
      >
        <div class="flex items-center gap-sp-m">
          <p
            data-part="counter"
            class="m-0 type-caption-1 uppercase tabular-nums"
            aria-live="polite"
            aria-atomic="true"
          >
            <span class="sr-only">Slide </span>{{ counter }}
          </p>
          <div class="flex gap-sp-xs" aria-hidden="true">
            <span
              v-for="(item, index) in slides"
              :key="item.id"
              data-part="bar"
              class="h-0.5 w-7 transition-colors duration-moderate"
              :class="index === current ? 'bg-primary' : 'bg-neutral-300'"
            />
          </div>
        </div>

        <div class="flex gap-sp-sm">
          <button
            type="button"
            :class="ARROW"
            :aria-controls="`awards-carousel-${uid}-slides`"
            aria-label="Previous award"
            @click="go(-1)"
          >
            <ChevronLeft :size="24" :stroke-width="1.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            :class="ARROW"
            :aria-controls="`awards-carousel-${uid}-slides`"
            aria-label="Next award"
            @click="go(1)"
          >
            <ChevronRight :size="24" :stroke-width="1.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Images stack in one cell too and change with the copy. -->
    <div
      v-if="slideImages.length"
      class="-order-1 grid aspect-593/403 flex-none overflow-hidden scr-768:order-none scr-768:flex-[0_0_45%] scr-1024:basis-[593px]"
    >
      <div
        v-for="(item, index) in slideImages"
        :key="slides[index].id"
        data-part="frame"
        class="col-start-1 row-start-1 min-h-0 motion-reduce:transition-none"
        :class="index === current ? FRAME.active : FRAME.inactive"
        :aria-hidden="index !== current ? 'true' : undefined"
      >
        <BaseImage
          :url="item.imageUrl ?? ''"
          :alt="item.imageAlt || ''"
          image-class="block size-full object-cover"
          :width="593"
          :height="403"
          sizes="(min-width: 1024px) 593px, (min-width: 768px) 45vw, 100vw"
          :priority="priority && index === 0"
        />
      </div>
    </div>
  </section>
</template>
