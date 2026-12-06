<script setup lang="ts">
import defaultFallbackImage from './assets/404-hero-fallback.jpg'
import { onMounted, ref } from 'vue'
import BaseImage from './BaseImage.vue'
import CtaButton from './CtaButton.vue'

export interface NotFoundCard {
  name: string
  url: string
  image?: string
}

/**
 * The 404 page: a kicker, the title, a line of help and a way back, with a
 * row of suggestions (stories or destinations) beside a large image. The
 * image is a random pick among the suggestions' images, chosen in the
 * browser so the server render and first paint agree on the fallback.
 */
const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    linkText?: string
    linkUrl?: string
    /** Heading over the suggestions, e.g. "Featured Stories". */
    listLabel?: string
    cards?: NotFoundCard[]
    /** Shown until (or unless) a suggestion's image is picked. */
    fallbackImage?: string
  }>(),
  {
    title: "Oops, we couldn't find that page.",
    subtitle: '',
    linkText: 'Back to homepage',
    linkUrl: '/',
    listLabel: 'Featured Stories',
    cards: () => [],
    fallbackImage: defaultFallbackImage,
  },
)

const heroImage = ref(props.fallbackImage)

onMounted(() => {
  const images = props.cards.map((card) => card.image).filter(Boolean)
  if (images.length) {
    heroImage.value = images[
      Math.floor(Math.random() * images.length)
    ] as string
  }
})
</script>

<template>
  <section class="w-full scr-320:mb-0 scr-1024:mb-0">
    <div class="flex w-full flex-col scr-1024:flex-row scr-1024:items-stretch">
      <!-- copy column -->
      <div
        class="order-2 flex flex-col scr-320:gap-sp-ml scr-320:px-sp-m scr-320:pt-sp-2xl scr-320:pb-sp-2xl scr-1024:order-1 scr-1024:w-3/5 scr-1024:justify-center scr-1024:gap-sp-l scr-1024:px-sp-5xl scr-1024:pt-sp-4xl scr-1024:pb-sp-l"
      >
        <span class="type-caption-1 text-neutral-500 uppercase">Error 404</span>
        <h1 class="type-display-4 text-primary" v-html="title"></h1>
        <p
          v-if="subtitle"
          class="max-w-[460px] type-subtitle-3 text-neutral-600"
        >
          {{ subtitle }}
        </p>

        <!-- `!w-fit`: the button's own widths (full on phones, auto above)
             would stretch it across this column. -->
        <CtaButton
          v-if="linkText"
          data-part="cta"
          class="mt-sp-s !w-fit"
          :href="linkUrl"
          :secondary="true"
        >
          {{ linkText }}
        </CtaButton>

        <!-- inline featured list -->
        <div
          v-if="cards.length"
          class="mt-sp-s flex flex-col scr-320:gap-sp-m scr-1024:gap-sp-ml"
        >
          <span
            data-part="list-label"
            class="type-caption-1 text-neutral-500 uppercase"
            >{{ listLabel }}</span
          >
          <div
            class="flex scr-320:gap-sp-sm scr-320:overflow-x-auto scr-1024:gap-sp-l scr-1024:overflow-visible"
          >
            <a
              v-for="card in cards"
              :key="card.url"
              data-part="card"
              class="group flex cursor-pointer flex-col no-underline hover:text-primary hover:underline scr-320:w-[80px] scr-320:shrink-0 scr-320:gap-sp-s scr-1024:w-[96px] scr-1024:gap-sp-s"
              :href="card.url"
            >
              <div class="aspect-square w-full overflow-hidden">
                <BaseImage
                  :url="card.image"
                  :alt="card.name"
                  :width="192"
                  image-class="size-full object-cover transition-transform duration-moderate ease-[ease] group-hover:scale-[1.04] hover:brightness-[.6]"
                />
              </div>
              <span class="type-subtitle-4 text-primary">{{ card.name }}</span>
            </a>
          </div>
        </div>
      </div>

      <!-- media column: the image fills whatever height the copy column
           defines (the row is items-stretch on desktop). The <img> is
           absolutely positioned so it never drives the flex row height
           itself. -->
      <div
        class="relative order-1 w-full overflow-hidden scr-320:h-[260px] scr-1024:order-2 scr-1024:h-auto scr-1024:min-h-[520px] scr-1024:w-2/5"
      >
        <img
          :src="heroImage"
          alt=""
          class="absolute inset-0 size-full object-cover"
          loading="eager"
        />
      </div>
    </div>
  </section>
</template>
