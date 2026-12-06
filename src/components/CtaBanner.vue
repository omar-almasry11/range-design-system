<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'
import CtaButton from './CtaButton.vue'
import CtaModalForm from './CtaModalForm.vue'
import type { CtaModalFormOptions } from './CtaModalForm.types'

/**
 * - `image`: copy column beside a large image on a cream panel; the action
 *   sits under the copy (CallToActionWimage).
 * - `panel`: a 4:1 rounded colour band, light Gibson headline left, action
 *   right (the `call-to-action` section, CtaSectionv3/v4).
 * - `bar`: a full-bleed charcoal strip, Fields headline left, pill link
 *   right (awards voting banner).
 */
export type CtaBannerVariant = 'image' | 'panel' | 'bar'

const props = withDefaults(
  defineProps<{
    variant?: CtaBannerVariant
    /** Headline. Rendered as HTML — Contentful titles can carry markup. */
    title: string
    /** Optional supporting copy under the headline. Rendered as HTML. */
    text?: string
    /** `image` only. */
    image?: string
    imageAlt?: string
    /** Label for the built-in action. Without it no action renders. */
    ctaText?: string
    /** Renders the action as a CtaButton link. Ignored when `modal` is set. */
    ctaHref?: string
    /**
     * Makes the action a CtaModalForm trigger (`ctaText` is its label). The
     * `#action` slot overrides both this and `ctaHref`.
     */
    modal?: CtaModalFormOptions
    /** Overrides the variant's background colour. */
    backgroundColor?: string
    /** Overrides the variant's text colour. */
    textColor?: string
    /** Element for the headline; match the page outline. */
    headingLevel?: 'h2' | 'h3' | 'p'
    /** Accessible name for the banner region. */
    ariaLabel?: string
  }>(),
  {
    variant: 'image',
    text: '',
    image: '',
    imageAlt: '',
    ctaText: '',
    ctaHref: '',
    modal: undefined,
    backgroundColor: '',
    textColor: '',
    headingLevel: 'h2',
    ariaLabel: '',
  },
)

const emit = defineEmits<{
  /** The link action was clicked. */
  ctaClick: [event: MouseEvent]
  /** The modal form was submitted (HubSpot's onFormSubmitted arguments). */
  submitted: [...args: unknown[]]
}>()

const VARIANT_COLORS: Record<CtaBannerVariant, { bg: string; text: string }> = {
  image: { bg: '#F9F5EF', text: '' },
  panel: { bg: '#357894', text: '#FFFFFF' },
  bar: { bg: '#231f20', text: '#FFFFFF' },
}

const rootStyle = computed(() => {
  const defaults = VARIANT_COLORS[props.variant]
  return {
    backgroundColor: props.backgroundColor || defaults.bg,
    color: props.textColor || defaults.text || undefined,
  }
})

const LAYOUT: Record<
  CtaBannerVariant,
  { root: string; inner: string; content: string; title: string; text: string }
> = {
  // Stacks image-over-copy below 1024px; side by side, 1168:529, above.
  image: {
    root: 'w-full max-w-sp-scr-1440 rounded-brd-lg',
    inner:
      'flex h-full w-full flex-col-reverse items-start gap-sp-ml p-sp-l scr-1024:aspect-1168/529 scr-1024:flex-row scr-1024:items-center scr-1024:justify-between scr-1024:px-sp-3xl scr-1024:py-sp-xl',
    content:
      'flex w-full flex-col gap-sp-m scr-1024:w-[308px] scr-1024:gap-sp-ml',
    // Figma CTA card (Story page): Display 4 title, Subtitle 4 copy.
    title: 'type-display-4',
    text: 'type-subtitle-4',
  },
  panel: {
    // Centred when its section is wider than the band.
    root: 'mx-auto w-full max-w-[1080px] rounded-brd-lg',
    // The 4:1 ratio sits on the padded box itself, not the outer band with a
    // full-height child, so the band still grows to fit its content (the
    // stacked mobile layout is taller than 4:1).
    inner:
      'flex aspect-4/1 w-full flex-col items-start gap-sp-ml p-sp-l scr-1024:flex-row scr-1024:items-center scr-1024:justify-between scr-1024:p-sp-2xl',
    content: 'flex w-full flex-col gap-sp-m scr-1024:w-1/2 scr-1024:gap-sp-ml',
    // Figma homepage CTA card: Gibson Light 72px = Subtitle 1. No mobile
    // frame; Subtitle 2 keeps the title to two lines in the narrow band.
    title: 'type-subtitle-2 scr-1024:type-subtitle-1',
    text: 'type-subtitle-3',
  },
  bar: {
    root: 'mb-sp-xl w-full shadow-card scr-768:mb-sp-3xl',
    inner:
      'mx-auto flex w-[min(100%-32px,1128px)] flex-col items-center justify-between gap-sp-l py-sp-xl scr-768:flex-row',
    content: 'flex flex-col gap-sp-s',
    title: 'text-center type-heading-2 scr-768:text-left',
    text: 'text-center type-subtitle-3 scr-768:text-left',
  },
}

const actionInContent = computed(() => props.variant === 'image')

const buttonProps = computed(() =>
  props.variant === 'bar'
    ? {
        inverted: true,
        class: 'min-h-[41px]! min-w-[241px] shrink-0 border-black!',
      }
    : { inverted: props.variant === 'panel', class: '' },
)

function onSubmitted(...args: unknown[]) {
  emit('submitted', ...args)
}
</script>

<template>
  <section
    :class="LAYOUT[variant].root"
    :style="rootStyle"
    :aria-label="ariaLabel || undefined"
  >
    <div data-part="inner" :class="LAYOUT[variant].inner">
      <div data-part="content" :class="LAYOUT[variant].content">
        <component
          :is="headingLevel"
          v-if="title"
          data-part="title"
          class="m-0"
          :class="LAYOUT[variant].title"
          v-html="title"
        />
        <p
          v-if="text"
          data-part="text"
          class="m-0 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
          :class="LAYOUT[variant].text"
          v-html="text"
        />

        <template v-if="actionInContent">
          <slot name="action">
            <CtaModalForm
              v-if="modal && ctaText"
              v-bind="modal"
              :button-text="ctaText"
              @submitted="onSubmitted"
            />
            <CtaButton
              v-else-if="ctaText && ctaHref"
              :href="ctaHref"
              v-bind="buttonProps"
              @click="emit('ctaClick', $event)"
            >
              {{ ctaText }}
            </CtaButton>
          </slot>
        </template>
      </div>

      <template v-if="!actionInContent">
        <slot name="action">
          <CtaModalForm
            v-if="modal && ctaText"
            v-bind="modal"
            :button-text="ctaText"
            @submitted="onSubmitted"
          />
          <CtaButton
            v-else-if="ctaText && ctaHref"
            :href="ctaHref"
            v-bind="buttonProps"
            @click="emit('ctaClick', $event)"
          >
            {{ ctaText }}
          </CtaButton>
        </slot>
      </template>

      <div
        v-if="variant === 'image'"
        class="w-full scr-1024:aspect-297/208 scr-1024:w-[736px] scr-1240:aspect-[788/525]"
      >
        <BaseImage
          v-if="image"
          image-class="w-full object-cover"
          :url="image"
          :alt="imageAlt"
          :width="788"
          sizes="(min-width: 1024px) 736px, calc(100vw - 96px)"
        />
      </div>
    </div>
  </section>
</template>
