<script lang="ts" setup>
import BaseImage from './BaseImage.vue'
import FormPanel from './FormPanel.vue'
import IconFactGrid, { type IconFactItem } from './IconFactGrid.vue'

/**
 * The top of an offer's details, in one centred column: the partner's
 * image or logo with the offer intro, the facts (route, departure, duration,
 * ship — or a hotel's style, airport, setting, rooms), the price lines, and
 * the "Get your Quote" form.
 */
withDefaults(
  defineProps<{
    image?: string
    imageAlt?: string
    /** `logo`: shown at its own width (hotel logos); `image`: 623px wide. */
    imageKind?: 'image' | 'logo'
    /** Pre-rendered rich text. */
    introHtml?: string
    facts?: IconFactItem[]
    /** Price lines, e.g. ["US$4,299", "CA$5,899"]. */
    prices?: string[]
    /** Under the prices, e.g. "Per person, taxes and fees included". */
    priceNote?: string
    /** Cabin or room category. */
    category?: string
    /** FormPanel props for the quote form; omit for no form. */
    form?: Record<string, any> | null
  }>(),
  {
    image: '',
    imageAlt: '',
    imageKind: 'image',
    introHtml: '',
    facts: () => [],
    prices: () => [],
    priceNote: '',
    category: '',
    form: null,
  },
)

const IMAGE = {
  image: '',
  // A logo is drawn at its own size, up to the 500px asked of the host's
  // image loader; the cap keeps a larger file (a static one) to the same box.
  logo: 'w-fit max-w-[min(100%,500px)]',
}
</script>

<template>
  <div class="flex w-full flex-col items-center gap-sp-xl text-primary">
    <div
      v-if="image || introHtml"
      class="flex flex-col items-center gap-sp-s scr-1024:max-w-[623px]"
    >
      <BaseImage
        v-if="image"
        :image-class="IMAGE[imageKind]"
        :url="image"
        :alt="imageAlt"
        :width="imageKind === 'logo' ? 500 : 623"
        :sizes="
          imageKind === 'logo' ? undefined : '(min-width: 1024px) 623px, 100vw'
        "
      />
      <div
        v-if="introHtml"
        class="text-center type-body-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        v-html="introHtml"
      />
    </div>

    <IconFactGrid
      v-if="facts.length"
      variant="offer"
      single-row-when-fits
      :items="facts"
    />

    <div
      v-if="prices.length || category"
      data-part="price"
      class="flex flex-col gap-sp-sm text-center type-body-2 font-semibold"
    >
      <p v-for="price in prices" :key="price" class="m-0">{{ price }}</p>
      <p v-if="prices.length && priceNote" class="m-0 type-subtitle-3">
        {{ priceNote }}
      </p>
      <p v-if="category" class="m-0 type-subtitle-3">{{ category }}</p>
    </div>

    <div v-if="form" class="w-full scr-1024:w-3/4">
      <FormPanel v-bind="form" />
    </div>
  </div>
</template>
