<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'
import CtaButton from './CtaButton.vue'

export type FeaturedArticleBannerVariant = 'magazine' | 'story'

const props = withDefaults(
  defineProps<{
    /**
     * `magazine` is the homepage magazine call-to-action: centred copy on a
     * coloured band, inverted CTA, image on the right from 1024px, opens in
     * a new tab. `story` is the featured advice story: left-aligned copy and
     * byline, no CTA, image on the left from 1024px.
     */
    variant?: FeaturedArticleBannerVariant
    /** The whole banner links here. Without it nothing renders. */
    href?: string
    /** Defaults to `_blank` for `magazine`, `_self` for `story`. */
    target?: '_self' | '_blank'
    /** Uppercase kicker. Defaults to "Latest Issue" / "Tips & Advice". */
    eyebrow?: string
    /** Rendered as HTML — Contentful titles can carry entities. */
    title?: string
    /** `story` only: rendered as "By A and B". */
    authors?: string[]
    /** `magazine` only: the button label. */
    ctaText?: string
    image?: string
    imageAlt?: string
    /**
     * Band colour behind the copy. Text is white on `magazine`, primary on
     * `story`, so pick a colour with enough contrast for that.
     */
    backgroundColor?: string
    headingLevel?: 'h2' | 'h3'
  }>(),
  {
    variant: 'magazine',
    href: '',
    target: undefined,
    eyebrow: undefined,
    title: '',
    authors: () => [],
    ctaText: '',
    image: '',
    imageAlt: '',
    backgroundColor: undefined,
    headingLevel: 'h2',
  },
)

const VARIANT_DEFAULTS: Record<
  FeaturedArticleBannerVariant,
  {
    eyebrow: string
    target: '_self' | '_blank'
    backgroundColor: string
    imageWidth: number
    imageSizes: string
  }
> = {
  magazine: {
    eyebrow: 'Latest Issue',
    target: '_blank',
    backgroundColor: '#406941',
    imageWidth: 960,
    imageSizes: '(min-width: 1024px) 50vw, 100vw',
  },
  story: {
    eyebrow: 'Tips & Advice',
    target: '_self',
    backgroundColor: '#E9D38D',
    imageWidth: 1000,
    imageSizes: '(min-width: 1440px) 900px, (min-width: 1024px) 55vw, 100vw',
  },
}

const defaults = computed(() => VARIANT_DEFAULTS[props.variant])
const linkTarget = computed(() => props.target ?? defaults.value.target)

const byline = computed(() => {
  const named = props.authors.filter(Boolean)
  if (!named.length) return ''
  if (named.length === 1) return `By ${named[0]}`
  return `By ${named.slice(0, -1).join(', ')} and ${named[named.length - 1]}`
})

// Image above copy on mobile; side by side from 1024px. Magazine puts the
// image on the right, story on the left.
// Title: magazine is the Figma homepage magazine banner (35:596): Display 4
// on mobile, Display 2 on desktop (S35). Story has no Figma frame: the old
// 32 / 48px Fields Regular is Heading 1.
const VARIANT: Record<
  FeaturedArticleBannerVariant,
  {
    root: string
    link: string
    copy: string
    text: string
    title: string
    media: string
  }
> = {
  magazine: {
    root: 'text-white',
    link: 'scr-1024:flex-row',
    copy: 'scr-1024:h-auto',
    text: 'items-center',
    title: 'text-center type-display-4 scr-1024:type-display-2',
    media: 'scr-1024:aspect-[3/2]',
  },
  story: {
    root: 'text-primary',
    link: 'scr-1024:flex-row-reverse',
    copy: 'px-sp-l',
    text: 'items-start',
    title: 'type-heading-1',
    media: 'bg-neutral-400 scr-1024:aspect-[648/549]',
  },
}
</script>

<template>
  <div
    v-if="href"
    class="flex w-full justify-center"
    :class="VARIANT[variant].root"
    :style="{
      backgroundColor: backgroundColor ?? defaults.backgroundColor,
    }"
  >
    <a
      class="flex h-full w-full flex-col-reverse text-inherit no-underline scr-1024:items-center scr-1024:justify-center"
      :class="VARIANT[variant].link"
      :href="href"
      :target="linkTarget"
      :rel="linkTarget === '_blank' ? 'noopener noreferrer' : undefined"
    >
      <div
        class="flex h-[356px] items-center justify-center scr-1024:w-1/2"
        :class="VARIANT[variant].copy"
      >
        <div
          class="flex w-full flex-col gap-sp-m"
          :class="VARIANT[variant].text"
        >
          <p data-part="eyebrow" class="m-0 type-caption-2 uppercase">
            {{ eyebrow ?? defaults.eyebrow }}
          </p>
          <component
            :is="headingLevel"
            data-part="title"
            class="m-0 hover:underline hover:decoration-1"
            :class="VARIANT[variant].title"
            v-html="title"
          />
          <p
            v-if="variant === 'story' && byline"
            data-part="byline"
            class="m-0 type-caption-1"
          >
            {{ byline }}
          </p>

          <!-- The whole banner is the link; the button is a visual affordance
               and stays out of the tab order. -->
          <CtaButton
            v-if="variant === 'magazine' && ctaText"
            data-part="cta"
            class="mt-sp-s h-[42px] min-w-60 px-sp-ml normal-case scr-1024:mt-sp-m scr-1024:w-auto"
            :inverted="true"
            tabindex="-1"
          >
            {{ ctaText }}
          </CtaButton>
        </div>
      </div>

      <div
        class="aspect-square overflow-hidden scr-1024:w-1/2"
        :class="VARIANT[variant].media"
      >
        <BaseImage
          image-class="h-full w-full object-cover object-center transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
          :url="image"
          :alt="imageAlt"
          :width="defaults.imageWidth"
          :sizes="defaults.imageSizes"
        />
      </div>
    </a>
  </div>
</template>
