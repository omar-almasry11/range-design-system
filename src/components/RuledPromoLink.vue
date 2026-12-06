<template>
  <section class="flex w-full flex-col items-center gap-sp-xl">
    <!-- The Section around it owns the gutter and the space above and below. -->
    <!-- Same max width as Main.vue `.body-container` / related stories. -->
    <div class="flex w-full max-w-[1280px] justify-center">
      <!-- Borders + padding live on the link so the whole band between the
           lines is clickable. The row is centred inside it. -->
      <a
        data-part="link"
        class="group/promo relative flex w-full justify-center border-t border-b border-primary px-0 py-sp-l text-primary no-underline scr-768:px-sp-l"
        :href="href"
      >
        <!-- Mobile: image above, title + arrow below. From 768px: one row
             (image | title …… arrow). -->
        <div
          class="flex w-full flex-col items-center gap-sp-l scr-768:flex-row scr-768:items-center scr-768:justify-between scr-768:gap-sp-xl"
        >
          <div
            v-if="image"
            data-part="image"
            class="h-[164px] w-[164px] shrink-0 overflow-hidden [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top"
          >
            <BaseImage
              image-class="w-full transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
              :url="image"
              :alt="imageAlt"
              :width="164"
              :height="164"
              sizes="164px"
            />
          </div>
          <!-- Eyebrow + title (+ arrow). Mobile: centred under the image.
               From 768px it fills the row, so the arrow or "View …" text sits
               at the far edge. -->
          <div
            class="flex flex-col items-center gap-sp-sm scr-768:min-w-0 scr-768:flex-1 scr-768:items-stretch"
          >
            <span
              v-if="eyebrow"
              data-part="eyebrow"
              class="m-0 type-caption-1 uppercase"
            >
              {{ eyebrow }}
            </span>
            <!-- = ArrowLabel lg text, for the `ctaText` variant. It stays
                 plain on hover (on the site, `[&:hover]:no-underline` beats
                 the global `a h3:hover` underline). -->
            <component
              :is="headingLevel"
              v-if="ctaText"
              class="m-0 type-heading-2 text-pretty [&:hover]:no-underline [&:hover]:decoration-auto"
            >
              {{ title }}
            </component>
            <ArrowLabel
              v-else
              class="scr-768:flex scr-768:w-full scr-768:justify-between"
              :class="UNDERLINE_LABEL_TEXT"
              :text="title"
              size="lg"
              :as="headingLevel"
            />
          </div>
          <ArrowLabel
            v-if="ctaText"
            data-part="cta"
            class="shrink-0"
            :class="UNDERLINE_LABEL_TEXT"
            :text="ctaText"
            size="md"
          />
        </div>
      </a>
    </div>
  </section>
</template>

<script lang="ts" setup>
import ArrowLabel from './ArrowLabel.vue'
import BaseImage from './BaseImage.vue'

/**
 * A ruled row: thumbnail, optional eyebrow and a title, ending in a large
 * arrow (default) or, with `ctaText`, that text beside a smaller arrow
 * ("View ship →"). One link for the whole row. Stack several with
 * RuledPromoList.
 */
withDefaults(
  defineProps<{
    /** Promo headline, e.g. a newsletter invite or a featured story title. */
    title: string
    href?: string
    /** Small 164×164 thumbnail on the left. Omit for text + arrow only. */
    image?: string
    imageAlt?: string
    headingLevel?: 'h2' | 'h3'
    /** Small uppercase label above the title, e.g. "Cruise line". */
    eyebrow?: string
    /** Ends the row in this text beside a smaller arrow, e.g. "View ship". */
    ctaText?: string
  }>(),
  {
    href: '#',
    image: '',
    imageAlt: '',
    headingLevel: 'h3',
    eyebrow: '',
    ctaText: '',
  },
)

// Underline only the copy beside the arrow (default title label, or ctaText)
// while the row's link is hovered or focused. Passed to ArrowLabel, whose
// text element is `data-part="text"`.
const UNDERLINE_LABEL_TEXT =
  'group-hover/promo:[&>[data-part=text]]:underline group-hover/promo:[&>[data-part=text]]:decoration-1 group-focus-visible/promo:[&>[data-part=text]]:underline group-focus-visible/promo:[&>[data-part=text]]:decoration-1'
</script>
