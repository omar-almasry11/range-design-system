<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'

const props = withDefaults(
  defineProps<{
    content?: string
    title?: string
    /** Optional line under the title, e.g. the fact's own headline. */
    headline?: string
    icon?: string
  }>(),
  {
    content: '',
    headline: '',
    title: 'Did you know?',
    icon: 'lightbulb-illustration',
  },
)

const section = ref<HTMLElement | null>(null)
const iconWrapper = ref<HTMLElement | null>(null)
const usesScrollDraw = computed(() => props.icon === 'lightbulb-illustration')

let observer: IntersectionObserver | undefined
let animationFrame: number | undefined
let isTrackingScroll = false

function setDrawProgress(progress: number) {
  iconWrapper.value?.style.setProperty(
    '--did-you-know-draw-progress',
    String(Math.min(1, Math.max(0, progress))),
  )
}

function updateDrawProgress() {
  animationFrame = undefined

  if (!section.value) return

  const viewportHeight = window.innerHeight
  const start = viewportHeight * 1.1
  const end = viewportHeight * 0.35
  const progress =
    (start - section.value.getBoundingClientRect().top) / (start - end)

  setDrawProgress(progress)
}

function scheduleDrawProgress() {
  if (animationFrame !== undefined) return

  animationFrame = window.requestAnimationFrame(updateDrawProgress)
}

function startTrackingScroll() {
  if (isTrackingScroll) return

  isTrackingScroll = true
  window.addEventListener('scroll', scheduleDrawProgress, { passive: true })
  window.addEventListener('resize', scheduleDrawProgress)
  scheduleDrawProgress()
}

function stopTrackingScroll() {
  if (!isTrackingScroll) return

  isTrackingScroll = false
  window.removeEventListener('scroll', scheduleDrawProgress)
  window.removeEventListener('resize', scheduleDrawProgress)

  if (animationFrame !== undefined) {
    window.cancelAnimationFrame(animationFrame)
    animationFrame = undefined
  }

  updateDrawProgress()
}

onMounted(() => {
  if (!usesScrollDraw.value || !section.value || !iconWrapper.value) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setDrawProgress(1)
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        startTrackingScroll()
      } else {
        stopTrackingScroll()
      }
    },
    { rootMargin: '150px 0px' },
  )

  observer.observe(section.value)
  updateDrawProgress()
})

onBeforeUnmount(() => {
  stopTrackingScroll()
  observer?.disconnect()
  observer = undefined
})
</script>

<template>
  <section
    ref="section"
    class="mx-auto flex w-[min(100%,80ch)] flex-col items-center gap-sp-m text-center text-primary"
  >
    <!-- Figma hotel details "Did you know?": Heading 2 title, Body 3 copy,
         32px apart. Centred in its section (the old hotel wrapper centred
         it). -->
    <!-- The lightbulb's strokes draw in as the section scrolls into view. -->
    <div
      ref="iconWrapper"
      :class="{
        '[&_path]:[stroke-dasharray:1] [&_path]:[stroke-dashoffset:calc(1-var(--did-you-know-draw-progress,0))] motion-reduce:[&_path]:[stroke-dashoffset:0]':
          usesScrollDraw,
      }"
    >
      <!-- Matches the intrinsic size the accordion illustrations render at. -->
      <DynamicIcon
        class="flex h-[76px] w-[75px] [&_svg]:size-full"
        aria-hidden="true"
        :data="{
          iconName: icon,
          iconColor: 'var(--color-primary)',
          width: 75,
          height: 76,
        }"
      />
    </div>
    <div class="flex w-full flex-col gap-sp-l">
      <h2 class="m-0 type-heading-2">{{ title }}</h2>
      <!-- No Figma style for the headline; Body 3 like the copy (see S12). -->
      <h3 v-if="headline" class="m-0 type-body-3 text-balance">
        {{ headline }}
      </h3>
      <div
        v-if="content"
        class="mx-auto my-0 type-body-3 text-pretty [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
        v-html="content"
      />
    </div>
  </section>
</template>
