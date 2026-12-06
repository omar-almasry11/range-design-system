<script setup lang="ts">
import sparkleIcon from './assets/icon-sparkle.svg'
import { computed, onMounted, onUnmounted, ref } from 'vue'

/**
 * The dark band under the awards hero that says where the awards are
 * (nominations open, voting open, winners…): a heading (with the gold
 * sparkle for winners), a line of copy, a button that scrolls to a section
 * on the page, and a live countdown to a date.
 */
const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    /** The gold sparkle beside the heading (winners). */
    sparkle?: boolean
    ctaText?: string
    /** Id of the element the button scrolls to (no leading #). */
    ctaTarget?: string
    /** Line above the countdown, e.g. "Voting closes in". */
    countdownLabel?: string
    /** Anything `Date` parses; no countdown without it. */
    countdownTo?: string
  }>(),
  {
    title: '',
    subtitle: '',
    sparkle: false,
    ctaText: '',
    ctaTarget: '',
    countdownLabel: '',
    countdownTo: '',
  },
)

const now = ref(Date.now())
let timer: number | undefined
onMounted(() => {
  timer = window.setInterval(() => (now.value = Date.now()), 1000)
})
onUnmounted(() => window.clearInterval(timer))

const target = computed(() => new Date(props.countdownTo).getTime())
const countdown = computed(() => {
  const remaining = target.value ? Math.max(0, target.value - now.value) : 0
  const seconds = Math.floor(remaining / 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return [
    { label: 'Days', value: pad(Math.floor(seconds / 86400)) },
    { label: 'Hrs', value: pad(Math.floor((seconds % 86400) / 3600)) },
    { label: 'Min', value: pad(Math.floor((seconds % 3600) / 60)) },
    { label: 'Sec', value: pad(seconds % 60) },
  ]
})

const scrollToTarget = () =>
  document
    .getElementById(props.ctaTarget)
    ?.scrollIntoView({ behavior: 'smooth' })
</script>

<template>
  <div
    class="relative z-1 bg-awards-dark pt-sp-3xl pb-sp-2xl text-center text-white scr-1024:flex scr-1024:min-h-[clamp(400px,47vh,592px)] scr-1024:flex-col scr-1024:items-center scr-1024:justify-center scr-1024:py-[clamp(28px,5.22vh,63px)]"
  >
    <!-- Figma Awards page: Display 4 title, Body 3 copy, Heading 1 countdown
         in gold. No mobile frame: the title is Heading 1 there (was 36px).
         Desktop: the band takes ~47% of the viewport height (the hero the
         other ~53%), so together they fill one screen; justify-content
         centres states with less content. -->
    <div
      class="mx-auto flex w-[min(100%-2*var(--spacing-sp-ml),var(--container-inset))] flex-col gap-sp-ml scr-768:gap-sp-l"
    >
      <div class="flex flex-col items-center gap-sp-m">
        <div class="flex flex-col items-center gap-sp-m scr-768:gap-sp-s">
          <div
            class="flex flex-col items-center justify-center gap-sp-m scr-768:flex-row"
          >
            <img
              v-if="sparkle"
              data-part="sparkle"
              class="h-[50px] w-[49px]"
              :src="sparkleIcon"
              alt=""
            />
            <h2 class="type-heading-1 scr-1024:type-display-4">{{ title }}</h2>
          </div>
          <p v-if="subtitle" class="max-w-[684px] type-body-3">
            {{ subtitle }}
          </p>
        </div>
        <!-- A white pill at Button Text, 20px from 768px like the large
             CtaButton. -->
        <a
          v-if="ctaText"
          :href="`#${ctaTarget}`"
          class="box-border inline-flex h-[60px] w-[366px] cursor-pointer items-center justify-center rounded-brd-round border border-primary bg-white px-sp-l py-sp-s type-button whitespace-nowrap text-primary no-underline transition-opacity duration-base hover:decoration-1 hover:opacity-85 max-scr-768:flex max-scr-768:w-[calc(100%+2*var(--spacing-sp-m))] scr-768:text-xl scr-768:leading-display scr-1024:h-[clamp(44px,6.5vh,60px)]"
          @click.prevent="scrollToTarget"
          >{{ ctaText }}</a
        >
      </div>
      <div
        v-if="countdownLabel || countdownTo"
        class="flex flex-col items-center gap-sp-m scr-768:gap-sp-sm"
      >
        <p v-if="countdownLabel" class="max-w-[684px] type-body-3">
          {{ countdownLabel }}
        </p>
        <div
          v-if="countdownTo"
          data-part="clock"
          class="mx-auto mt-sp-s inline-grid grid-cols-[repeat(4,auto)] gap-sp-s scr-768:gap-sp-ml"
          aria-label="Countdown"
        >
          <!-- The ::after is a rule centred in the gap between units. -->
          <div
            v-for="part in countdown"
            :key="part.label"
            class="relative grid min-w-[60px] place-items-center gap-sp-xs px-sp-xs not-last:after:absolute not-last:after:inset-y-0 not-last:after:-right-sp-2xs not-last:after:w-px not-last:after:bg-white/25 not-last:after:content-[''] scr-768:min-w-[78px] scr-768:px-sp-sm scr-768:not-last:after:-right-[calc(var(--spacing-sp-ml)/2)]"
          >
            <span
              :key="part.value"
              data-part="value"
              class="inline-block min-w-[1.4em] text-center type-heading-1 text-awards-gold tabular-nums"
              >{{ part.value }}</span
            >
            <!-- No Figma style for the unit labels: Caption 3 (see S15). -->
            <span class="type-caption-3 uppercase">{{ part.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The countdown's pop when a value changes: Vue renames a scoped @keyframes,
   so the rule that uses it has to live in the same block. */
[data-part='value'] {
  animation: awards-countdown-pop 0.38s ease;
}

@keyframes awards-countdown-pop {
  from {
    opacity: 0.45;
  }
  to {
    opacity: 1;
  }
}
</style>
