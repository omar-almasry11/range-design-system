<template>
  <div class="relative flex w-full flex-col gap-section-header">
    <!-- Layout only: the Section around it owns the gutter, the width
         (Figma's contact page sits on the 1128px inset column) and the space
         above and below. -->
    <div class="flex w-full flex-col gap-sp-xl" :class="LAYOUT[layout].inner">
      <div class="flex flex-col" :class="LAYOUT[layout].intro">
        <component
          :is="titleTag"
          v-if="title"
          class="m-0 type-display-3 text-primary"
          v-html="title"
        />
        <!-- Rich text: its headings and links are styled from here (a
             text-only link underlines when hovered). -->
        <div
          v-if="descriptionHtml"
          data-part="description"
          class="mt-sp-xl flex flex-col gap-sp-xl type-body-3 text-primary [&_li]:font-secondary [&_p]:m-0 [&_p]:whitespace-pre-line"
          :class="RICH_TEXT"
          v-html="descriptionHtml"
        />
      </div>

      <div data-part="form" class="w-full" :class="LAYOUT[layout].form">
        <slot />
      </div>
    </div>

    <div v-if="image" class="flex w-full justify-center">
      <BaseImage
        image-class="w-full"
        :url="image"
        :alt="imageAlt"
        :width="1440"
        sizes="(min-width: 1440px) 1248px, 100vw"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import BaseImage from './BaseImage.vue'

/**
 * - `split`: intro left (max 623px), form right from 1024px (Contact Us).
 * - `stacked`: intro, then the form at half width from 1200px, then the
 *   image (the newsletter page as it renders today).
 */
export type FormPageLayoutVariant = 'split' | 'stacked'

// Split (Contact Us): intro and form side by side from 1024px, 48px apart,
// as Figma's two 540px columns.
const LAYOUT: Record<
  FormPageLayoutVariant,
  { inner: string; intro: string; form: string }
> = {
  split: {
    inner: 'scr-1024:flex-row scr-1024:items-start',
    intro: 'scr-1024:min-w-0 scr-1024:flex-1',
    form: 'scr-1024:min-w-0 scr-1024:flex-1',
  },
  stacked: {
    inner: '',
    intro: '',
    form: 'min-[1201px]:max-w-[50%]',
  },
}

// Headings and links inside the description (it arrives as HTML). The sizes
// are the site's heading scale; line heights are written out where the size
// has a fixed one.
const RICH_TEXT = [
  '[&_:is(h1,h2,h3,h4,h5)]:font-primary',
  'scr-320:[&_h1]:text-display-6 scr-768:[&_h1]:text-5xl',
  '[&_h2]:text-4xl [&_h2]:leading-[2.5rem]',
  'scr-320:[&_h3]:text-[1.125rem] scr-768:[&_h3]:text-2xl scr-768:[&_h3]:leading-[2rem]',
  'scr-320:[&_h4]:text-[1.125rem] scr-576:[&_h4]:text-[1.25rem] scr-1240:[&_h4]:text-2xl scr-1240:[&_h4]:leading-[2rem]',
  '[&_h5]:text-[1.125rem]',
  '[&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1',
  '[&_hr]:border-gray-200',
]

withDefaults(
  defineProps<{
    /** Page title. Rendered as HTML (Contentful titles can carry entities). */
    title?: string
    titleTag?: 'h1' | 'h2'
    /**
     * Intro copy as HTML. Convert Contentful rich text first, e.g. with
     * `documentToHtmlString(componentData.description)`.
     */
    descriptionHtml?: string
    /** Full-width image under the form. */
    image?: string
    imageAlt?: string
    layout?: FormPageLayoutVariant
  }>(),
  {
    title: '',
    titleTag: 'h1',
    descriptionHtml: '',
    image: '',
    imageAlt: '',
    layout: 'split',
  },
)
</script>
