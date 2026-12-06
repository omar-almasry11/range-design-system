<template>
  <a
    class="flex cursor-pointer flex-col overflow-hidden text-inherit no-underline"
    :href="href"
  >
    <!-- The root is a column that fills its grid row, so the facts row lines
         up across cards. -->
    <div class="flex w-full flex-1 flex-col items-start gap-sp-l">
      <BaseImage
        image-class="aspect-[664/402.42] w-full bg-neutral-400 object-cover object-center transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
        :url="image"
        :alt="imageAlt"
        :width="664"
        :height="402"
        :sizes="imageSizes"
      />

      <div
        class="flex flex-1 flex-col items-start justify-between gap-sp-ml self-stretch scr-768:gap-sp-xl"
      >
        <div
          data-part="heading"
          class="flex flex-col items-start gap-sp-m self-stretch"
        >
          <!-- The stroke width is the site's `.app-icon` rule (_elements.css). -->
          <StarsRating
            v-if="rating"
            class="[&_.app-icon]:stroke-[1.5px]"
            :stars="rating"
          />
          <span
            v-if="eyebrow"
            data-part="caption"
            class="type-caption-1 capitalize"
            v-html="eyebrow"
          />
          <component
            :is="headingLevel"
            data-part="title"
            class="m-0 type-heading-2 text-primary"
            :class="TITLE_HOVER[headingLevel]"
            v-html="title"
          />
          <span
            v-if="location"
            data-part="caption"
            class="type-caption-1 capitalize"
            >{{ location }}</span
          >
        </div>

        <!-- Rules sit between facts: a left border plus the same gap as padding. -->
        <dl
          v-if="visibleDetails.length"
          class="m-0 flex items-start gap-sp-sm scr-1024:gap-sp-l"
        >
          <div
            v-for="detail in visibleDetails"
            :key="detail.label"
            data-part="fact"
            class="flex flex-col items-start gap-sp-l not-first:border-l not-first:border-neutral-500 not-first:pl-sp-sm scr-1024:not-first:pl-sp-l"
          >
            <dt class="m-0 type-caption-1">{{ detail.label }}</dt>
            <dd
              class="m-0 type-heading-4 text-primary hover:underline hover:decoration-1"
              v-html="detail.value"
            />
          </div>
        </dl>
      </div>
    </div>
  </a>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'
import StarsRating from '../internal/StarsRating.vue'

export interface DirectoryCardDetail {
  /** Small caps label, e.g. "Fleet" or "Rooms". */
  label: string
  /** Rendered as HTML. Empty values are dropped, with their divider. */
  value?: string | number | null
}

export interface DirectoryCardItem {
  /** Rendered as HTML — Contentful names can carry entities. */
  title: string
  href: string
  image?: string
  imageAlt?: string
  /** Caption above the title, e.g. a ship's cruise line. HTML. */
  eyebrow?: string
  /** Hotel star rating (0–5, halves allowed), shown above the title. */
  rating?: number
  /** Caption under the title, e.g. "City - Country". */
  location?: string
  /** Key facts row, separated by thin rules. */
  details?: DirectoryCardDetail[]
}

const props = withDefaults(
  defineProps<
    DirectoryCardItem & {
      /** Match the page outline; the title is a heading. */
      headingLevel?: 'h2' | 'h3'
      /** Override when the card sits in a slot other than the 2-up grid. */
      imageSizes?: string
    }
  >(),
  {
    image: '',
    imageAlt: '',
    eyebrow: '',
    rating: 0,
    location: '',
    details: () => [],
    headingLevel: 'h2',
    imageSizes: '(min-width: 1360px) 640px, (min-width: 1024px) 47vw, 100vw',
  },
)

// What the card does under the pointer: the photo dims, the facts' values
// are underlined and so is an `h3` title (an `h2` is not). These were the
// site's global link rules (`a img:hover`, `a h3:hover`, `a dd:hover` in
// _elements.css); the card carries them itself.
const TITLE_HOVER: Record<'h2' | 'h3', string> = {
  h2: '',
  h3: 'hover:underline hover:decoration-1',
}

const visibleDetails = computed(() =>
  props.details
    .filter((detail) => detail.value !== undefined && detail.value !== null)
    .filter((detail) => String(detail.value).trim() !== '')
    .map((detail) => ({ label: detail.label, value: String(detail.value) })),
)
</script>
