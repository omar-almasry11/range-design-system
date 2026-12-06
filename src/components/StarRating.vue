<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'

const props = withDefaults(
  defineProps<{
    rating?: number
  }>(),
  {
    rating: 0,
  },
)

const normalizedRating = computed(() =>
  Math.min(5, Math.max(0, Number(props.rating) || 0)),
)
const fullStars = computed(() => Math.floor(normalizedRating.value))
const hasHalfStar = computed(() => normalizedRating.value % 1 > 0)
const stars = computed(() => [
  ...Array.from({ length: fullStars.value }, (_, index) => ({
    key: `full-${index}`,
    iconName: 'hotel-black-stars',
  })),
  ...(hasHalfStar.value
    ? [{ key: 'half', iconName: 'hotel-half-black-star' }]
    : []),
])

const animationStarted = ref(false)
let animationTimer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  animationTimer = window.setTimeout(() => {
    animationStarted.value = true
  }, 700)
})

onBeforeUnmount(() => {
  if (animationTimer) {
    window.clearTimeout(animationTimer)
  }
})
</script>

<template>
  <div
    class="flex items-center justify-center gap-sp-sm scr-768:gap-sp-m"
    :aria-label="`${normalizedRating} out of 5 stars`"
    role="img"
  >
    <DynamicIcon
      v-for="(star, index) in stars"
      :key="star.key"
      class="flex size-4 [transform:translateY(4px)] stroke-[1.5px] opacity-0 motion-reduce:[transform:none] motion-reduce:opacity-100 scr-768:size-[19px] [&_svg]:size-full"
      :data-revealed="animationStarted || undefined"
      :style="{ animationDelay: `${index * 140}ms` }"
      :data="{ iconName: star.iconName }"
    />
  </div>
</template>

<style scoped>
/* The reveal animation: Vue renames a scoped @keyframes, so the rule that
   plays it has to live in the same block. */
[data-revealed] {
  animation: star-rating-reveal 360ms ease-in forwards;
}

@keyframes star-rating-reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-revealed] {
    animation: none;
  }
}
</style>
