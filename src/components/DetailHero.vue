<script lang="ts" setup>
import BaseImage from './BaseImage.vue'
import HeroExcerpt from './HeroExcerpt.vue'
import ShareBar from './ShareBar.vue'

/**
 * `compact` is the ship-profile hero: 32px between title and image, a
 * landscape image at every width, tighter spacing under 576px.
 * `spacious` is the cruise-line hero: 96px between title and image, and a
 * square image capped at 361px below 1024px.
 */
export type DetailHeroVariant = 'compact' | 'spacious'

export type DetailHeroShareButton = 'facebook' | 'x' | 'instagram' | 'link'

const props = withDefaults(
  defineProps<{
    /** The page's h1. Rendered as HTML — Contentful names can carry entities. */
    title?: string
    /** Small caption above the title, e.g. the parent cruise line. HTML. */
    eyebrow?: string
    /** Turns the eyebrow into an underlined link. */
    eyebrowHref?: string
    /** Hero image URL (a responsive srcset when the host can resize it). */
    image?: string
    imageAlt?: string
    /**
     * Load the hero image eagerly with high fetch priority. It is almost
     * always the LCP element, so this defaults on.
     */
    imagePriority?: boolean
    /** Pre-rendered rich-text description shown under the share bar. */
    description?: string
    /** Share buttons to show. Pass an empty array to hide the share bar. */
    shareButtons?: DetailHeroShareButton[]
    /** URL to share; defaults to the current page at click time. */
    shareUrl?: string
    variant?: DetailHeroVariant
  }>(),
  {
    title: '',
    eyebrow: '',
    eyebrowHref: '',
    image: '',
    imageAlt: '',
    imagePriority: true,
    description: '',
    shareButtons: () => ['facebook', 'x', 'link'],
    shareUrl: undefined,
    variant: 'compact',
  },
)

// What each variant adds to the parts. `compact` tightens under 576px.
const VARIANT: Record<
  DetailHeroVariant,
  {
    root: string
    anchor: string
    heading: string
    media: string
    image: string
    details: string
    excerpt: string
  }
> = {
  compact: {
    root: 'max-scr-576:mb-sp-m scr-576:mb-sp-2xl',
    anchor: 'gap-sp-l max-scr-576:gap-sp-s',
    heading: 'scr-576:mb-sp-l scr-1024:mb-0',
    media: '',
    image: '',
    details: 'gap-sp-2xl max-scr-576:mt-sp-ml max-scr-576:gap-sp-m',
    excerpt: 'scr-320:mb-sp-l scr-1024:mb-sp-2xl',
  },
  spacious: {
    root: 'scr-320:mb-sp-2xl',
    anchor: 'gap-sp-3xl',
    heading: '',
    media: 'scr-320:mx-auto scr-320:max-w-[361px] scr-1024:max-w-content',
    image:
      'h-auto scr-320:aspect-square scr-320:max-h-[361px] scr-320:max-w-[361px] scr-1024:max-h-[583px] scr-1024:max-w-content',
    details: 'mt-sp-l gap-sp-l scr-1024:gap-sp-2xl',
    excerpt: 'mb-sp-l',
  },
}

const IMAGE_SIZES: Record<DetailHeroVariant, string> = {
  compact: '(min-width: 1440px) 1360px, 100vw',
  spacious: '(min-width: 1440px) 1360px, (min-width: 1024px) 100vw, 361px',
}
</script>

<template>
  <section
    class="body-container flex w-full flex-col items-center text-primary scr-320:px-sp-m scr-1024:mb-sp-xl scr-1024:px-sp-l"
    :class="VARIANT[variant].root"
  >
    <div
      class="w-full max-w-sp-scr-1440 scr-320:mt-0 scr-320:pt-sp-l scr-1024:mt-sp-hd scr-1024:pt-sp-2xl"
    >
      <div
        class="flex w-full flex-col items-center justify-start"
        :class="VARIANT[variant].anchor"
      >
        <div
          class="flex flex-col items-center scr-320:w-full scr-320:gap-sp-s scr-1024:w-4/5 scr-1024:gap-sp-xl"
          :class="VARIANT[variant].heading"
        >
          <component
            :is="eyebrowHref ? 'a' : 'p'"
            v-if="eyebrow"
            data-part="eyebrow"
            class="m-0 text-center type-caption-1 transition-colors duration-moderate"
            :class="{
              'underline hover:text-neutral-600 [&:not(:has(>*)):hover]:decoration-1':
                eyebrowHref,
            }"
            :href="eyebrowHref || undefined"
            v-html="eyebrow"
          />
          <!-- Figma ship profile: Display 4, Display 3 from 768px. -->
          <h1
            class="m-0 text-center type-display-4 scr-768:type-display-3"
            v-html="title"
          />
        </div>

        <!-- The media slot takes a gallery or carousel in place of the image. -->
        <div
          v-if="image || $slots.media"
          data-part="media"
          class="flex w-full flex-col items-start gap-sp-s self-stretch scr-320:pb-sp-sm scr-1024:mb-sp-2xl"
          :class="VARIANT[variant].media"
        >
          <slot name="media">
            <BaseImage
              :image-class="
                [
                  'w-full object-cover object-center scr-1024:aspect-[1360/583]',
                  VARIANT[variant].image,
                ].join(' ')
              "
              :url="image"
              :alt="imageAlt"
              :width="1360"
              :height="583"
              :sizes="IMAGE_SIZES[props.variant]"
              :priority="imagePriority"
            />
          </slot>
        </div>
      </div>

      <div
        v-if="shareButtons.length || description"
        class="flex flex-col items-center"
        :class="VARIANT[variant].details"
      >
        <ShareBar
          v-if="shareButtons.length"
          :buttons="shareButtons"
          :url="shareUrl"
        />
        <HeroExcerpt :class="VARIANT[variant].excerpt" :html="description" />
      </div>
    </div>
  </section>
</template>
