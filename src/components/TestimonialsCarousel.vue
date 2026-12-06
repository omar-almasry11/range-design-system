<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

export interface Testimonial {
  /** Small caps line, e.g. where the traveller is from. */
  eyebrow?: string
  /** HTML. */
  title?: string
  /** HTML. */
  content?: string
  author?: string
}

/**
 * Client testimonials between two rules, one at a time (Preline carousel,
 * arrows when there is more than one). The carousel takes the height of the
 * slide on show.
 */
const props = withDefaults(defineProps<{ items?: Testimonial[] }>(), {
  items: () => [],
})

const carouselRef = ref<HTMLElement | null>(null)
let activeClassObserver: MutationObserver | null = null
let slideSizeObserver: ResizeObserver | null = null

function syncActiveSlideHeight() {
  const activeSlide = carouselRef.value?.querySelector(
    '.hs-carousel-slide.active',
  ) as HTMLElement | null
  if (activeSlide && carouselRef.value) {
    carouselRef.value.style.height = `${activeSlide.scrollHeight}px`
  }
}

function observeSlides() {
  activeClassObserver?.disconnect()
  slideSizeObserver?.disconnect()
  const slides = carouselRef.value?.querySelectorAll('.hs-carousel-slide')
  if (!slides?.length || typeof MutationObserver === 'undefined') return
  // Preline toggles "active" on slide change (click, swipe, autoplay).
  activeClassObserver = new MutationObserver(syncActiveSlideHeight)
  slides.forEach((slide) =>
    activeClassObserver!.observe(slide, {
      attributes: true,
      attributeFilter: ['class'],
    }),
  )
  if (typeof ResizeObserver !== 'undefined') {
    slideSizeObserver = new ResizeObserver(syncActiveSlideHeight)
    slides.forEach((slide) => slideSizeObserver!.observe(slide))
  }
  syncActiveSlideHeight()
}

watch(() => props.items, observeSlides, { immediate: true, flush: 'post' })

onBeforeUnmount(() => {
  activeClassObserver?.disconnect()
  slideSizeObserver?.disconnect()
})
</script>

<template>
  <div class="w-full border-y border-primary py-sp-xl">
    <!-- Between two rules, as the old BetweenLinesDivider drew it. -->
    <h3 class="mb-sp-l type-caption-2">
      TESTIMONIAL<span v-if="items.length !== 1">S</span>
    </h3>
    <div
      data-hs-carousel='{
      "loadingClasses": "opacity-0"
    }'
      class="relative"
    >
      <div
        class="hs-carousel relative h-fit min-h-[500px] w-full overflow-hidden rounded-brd-s bg-white transition-[height] duration-[400ms] ease-[ease]"
        ref="carouselRef"
      >
        <div
          class="hs-carousel-body flex flex-nowrap items-start opacity-0 transition-transform duration-700"
        >
          <div
            class="hs-carousel-slide h-fit"
            v-for="(testimonial, testimonialIndex) in items"
            :key="`slide-${testimonialIndex}`"
          >
            <!-- The type-* classes carry the text styles (Figma advisor
                 testimonials: Caption 2 labels). -->
            <div
              class="m-auto flex h-full max-w-[750px] flex-col justify-center gap-sp-l p-sp-s text-center"
            >
              <p class="m-0 type-caption-2 text-primary uppercase">
                {{ testimonial.eyebrow }}
              </p>
              <h4
                class="type-heading-1 text-primary [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
                v-html="testimonial.title"
              ></h4>
              <p
                class="m-0 type-subtitle-3 text-primary [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
                v-html="testimonial.content"
              ></p>
              <p class="m-0 type-caption-1 text-primary">
                {{ testimonial.author }}
              </p>

              <p class="m-0">
                {{ testimonialIndex + 1 }} of {{ items.length }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        class="flex w-full items-center justify-center"
        v-if="items.length > 1"
      >
        <button
          type="button"
          class="hs-carousel-prev hs-carousel:disabled:opacity-50 inset-y-0 inset-s-0 inline-flex h-full w-[46px] items-center justify-center rounded-full border-none bg-white px-6 py-2 font-secondary text-primary hover:bg-transparent disabled:pointer-events-none scr-320:relative scr-1024:absolute [&_svg]:stroke-[1.5px]"
        >
          <span class="text-2xl" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="51"
              viewBox="0 0 50 51"
              fill="none"
            >
              <path
                d="M33.3334 25.4999H16.6667M16.6667 25.4999L25.0001 17.1666M16.6667 25.4999L25.0001 33.8333M45.8334 25.4999C45.8334 37.0059 36.506 46.3333 25.0001 46.3333C13.4941 46.3333 4.16675 37.0059 4.16675 25.4999C4.16675 13.994 13.4941 4.66661 25.0001 4.66661C36.506 4.66661 45.8334 13.994 45.8334 25.4999Z"
                stroke="#020617"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <span class="sr-only">Previous</span>
        </button>
        <button
          type="button"
          class="hs-carousel-next hs-carousel:disabled:opacity-50 inset-y-0 inset-e-0 inline-flex h-full w-[46px] items-center justify-center rounded-full border-none bg-white px-6 py-2 font-secondary text-primary hover:bg-transparent disabled:pointer-events-none scr-320:relative scr-1024:absolute [&_svg]:stroke-[1.5px]"
        >
          <span class="sr-only">Next</span>
          <span class="text-2xl" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="51"
              viewBox="0 0 50 51"
              fill="none"
            >
              <path
                d="M16.6667 25.4999H33.3334M33.3334 25.4999L25.0001 33.8333M33.3334 25.4999L25.0001 17.1666M45.8334 25.4999C45.8334 37.0059 36.506 46.3333 25.0001 46.3333C13.4941 46.3333 4.16675 37.0059 4.16675 25.4999C4.16675 13.994 13.4941 4.66661 25.0001 4.66661C36.506 4.66661 45.8334 13.994 45.8334 25.4999Z"
                stroke="#020617"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
    </div>
    <!-- End Slider -->
  </div>
</template>
