<script lang="ts" setup>
import { onBeforeUnmount, onMounted } from 'vue'
import CtaButton from './CtaButton.vue'

/**
 * A viewport-pinned CTA bar: headline on the left, button on the right.
 *
 * Presentational only. It does not decide when to show itself — the consumer
 * owns that and drives `visible`, which keeps page-specific concerns (scroll
 * position, what other elements are on screen) out of the design system and
 * makes both states renderable in isolation.
 *
 * While mounted it hides HubSpot's own bottom-anchored CTA, which would
 * otherwise sit on top of this bar (see the unscoped style below).
 */
const props = withDefaults(
  defineProps<{
    title: string
    ctaText: string
    ctaHref: string
    visible?: boolean
    /** Announced to screen readers; falls back to the visible headline. */
    ariaLabel?: string
  }>(),
  {
    visible: false,
    ariaLabel: '',
  },
)

defineEmits<{
  ctaClick: [event: MouseEvent]
}>()

// HubSpot injects its bar into <body> asynchronously, so a flag on <html>
// and a plain CSS rule reach it whenever it appears; removed on unmount so
// it doesn't leak to other pages on an Inertia visit.
const HUBSPOT_SUPPRESS_CLASS = 'has-sticky-cta-bar'
onMounted(() => document.documentElement.classList.add(HUBSPOT_SUPPRESS_CLASS))
onBeforeUnmount(() =>
  document.documentElement.classList.remove(HUBSPOT_SUPPRESS_CLASS),
)

// With reduced motion the bar fades in place instead of sliding up.
const STATE = {
  visible: 'visible translate-y-0 opacity-100',
  hidden:
    'pointer-events-none invisible translate-y-full opacity-0 motion-reduce:translate-y-0',
}
</script>

<template>
  <section
    class="fixed bottom-0 left-0 z-40 w-full bg-awards-dark shadow-card transition-[transform,opacity,visibility] duration-moderate ease-[ease] motion-reduce:transition-[opacity,visibility] motion-reduce:duration-base"
    :class="visible ? STATE.visible : STATE.hidden"
    :aria-hidden="!visible"
    :aria-label="ariaLabel || title"
  >
    <!-- Under the fixed header (z-50). -->
    <div
      class="mx-auto flex w-[min(100%-2*var(--spacing-sp-ml),var(--container-inset))] flex-col items-center justify-between gap-sp-m py-sp-ml scr-768:flex-row scr-768:gap-sp-l scr-768:py-sp-l"
    >
      <p class="m-0 text-center type-heading-2 text-white scr-768:text-left">
        {{ title }}
      </p>

      <CtaButton
        :href="ctaHref"
        inverted
        class="min-h-[41px]! min-w-[241px] shrink-0 border-white!"
        :tabindex="visible ? undefined : -1"
        @click="$emit('ctaClick', $event)"
      >
        {{ ctaText }}
      </CtaButton>
    </div>
  </section>
</template>

<!-- Not scoped: HubSpot's element is outside this component. Inert without
     the <html> flag above. -->
<style>
html.has-sticky-cta-bar #hs-web-interactives-bottom-anchor {
  display: none !important;
}
</style>
