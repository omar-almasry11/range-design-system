<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'
import type { FeaturedStoryHeroItem } from './FeaturedStoryHero.vue'
import type { StoryCardItem } from './StoryCardGrid.vue'

/**
 * The top of the homepage: the lead story in the centre, flanked by two
 * stories on each side (the "mosaic").
 *
 * Desktop stacks the lead and the mosaic in one grid cell, so the row takes
 * its height from the taller of the two and both measure against the same
 * box. Both start 7.25rem down: the animated Range wordmark rests above them
 * (restingTop in RangeHeaderLogoStore.ts), and the "g" only keeps its overlap
 * with the images while the three move together. The centre is 53.53% wide
 * and each side 17.06% (Figma's 728px and 232px of 1360px), 58% / 15.5%
 * between 1024 and 1239px.
 *
 * Mobile: the lead, then the four stories two to a row.
 */
const props = withDefaults(
  defineProps<{
    lead?: FeaturedStoryHeroItem | null
    /** The side stories; the first two go left, the next two right. */
    stories?: StoryCardItem[]
    /** The lead's title tag; the side stories are one level below. */
    headingLevel?: 'h2' | 'h3'
    /**
     * A visually hidden h1 for the page, when the hero opens a page with no
     * visible one (the homepage).
     */
    srTitle?: string
  }>(),
  {
    srTitle: '',
    lead: null,
    stories: () => [],
    headingLevel: 'h2',
  },
)

const columns = computed(() => [
  props.stories.slice(0, 2),
  props.stories.slice(2, 4),
])

const cardHeading = computed(() => (props.headingLevel === 'h2' ? 'h3' : 'h4'))

const byline = (authors?: string[]) => {
  const named = (authors ?? []).filter(Boolean)
  if (!named.length) return ''
  if (named.length === 1) return `By ${named[0]}`
  return `By ${named.slice(0, -1).join(', ')} and ${named[named.length - 1]}`
}
</script>

<template>
  <div
    class="relative flex w-full flex-col gap-sp-ml text-primary scr-1024:grid scr-1024:grid-cols-1 scr-1024:gap-0"
  >
    <h1 v-if="srTitle" class="sr-only">{{ srTitle }}</h1>
    <!-- Desktop: the lead and the mosaic share one grid cell. -->
    <a
      v-if="lead"
      data-part="lead"
      class="group flex w-full flex-col items-center gap-sp-sm text-inherit no-underline scr-1024:mx-auto scr-1024:w-[58%] scr-1024:self-start scr-1024:pt-[7.25rem] scr-1024:[grid-area:1/1] scr-1240:w-[53.53%]"
      :href="lead.href"
    >
      <span
        class="block aspect-[728/485] w-full overflow-hidden bg-neutral-300"
      >
        <BaseImage
          image-class="h-full w-full object-cover object-center transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
          :url="lead.image"
          :alt="lead.imageAlt"
          :width="1456"
          :height="970"
          sizes="(min-width: 1344px) 685px, (min-width: 1240px) 54vw, (min-width: 1024px) 58vw, 100vw"
          :priority="true"
        />
      </span>
      <span class="flex w-full flex-col items-center gap-sp-m text-center">
        <span
          v-if="lead.category"
          data-part="category"
          class="type-caption-1 uppercase"
          >{{ lead.category }}</span
        >
        <component
          :is="headingLevel"
          class="m-0 type-heading-1 group-hover:underline group-hover:decoration-1"
          v-html="lead.title"
        />
        <span
          v-if="lead.description"
          data-part="description"
          class="line-clamp-2 type-subtitle-3 scr-1024:w-3/4"
          v-html="lead.description"
        />
        <span
          v-if="byline(lead.authors)"
          data-part="byline"
          class="type-caption-1"
          >{{ byline(lead.authors) }}</span
        >
      </span>
    </a>

    <div
      v-if="stories.length"
      data-part="mosaic"
      class="flex w-full flex-col gap-sp-m scr-1024:aspect-1440/758 scr-1024:flex-row scr-1024:justify-between scr-1024:self-start scr-1024:pt-[7.25rem] scr-1024:[grid-area:1/1]"
    >
      <div
        v-for="(column, side) in columns"
        :key="side"
        data-part="column"
        class="flex w-full gap-sp-m scr-1024:w-[15.5%] scr-1024:flex-col scr-1024:justify-between scr-1024:gap-sp-xl scr-1240:w-[17.06%]"
      >
        <a
          v-for="(story, index) in column"
          :key="`${index}-${story.href}`"
          data-part="card"
          class="group flex w-full flex-col gap-sp-sm text-inherit no-underline"
          :href="story.href"
        >
          <!-- The outer corners of the mosaic go 16:9 on desktop: the left
               column's first story and the right column's last. -->
          <span
            class="block aspect-square w-full overflow-hidden bg-neutral-300"
            :class="{
              'scr-1024:aspect-video': side
                ? index === column.length - 1
                : index === 0,
            }"
          >
            <BaseImage
              image-class="h-full w-full object-cover object-center transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
              :url="story.image"
              :alt="story.imageAlt"
              :width="460"
              sizes="(min-width: 1024px) 440px, 340px"
              quality="auto:good"
            />
          </span>
          <span
            v-if="story.category"
            data-part="category"
            class="type-caption-1 uppercase"
            >{{ story.category }}</span
          >
          <component
            :is="cardHeading"
            data-part="card-title"
            class="m-0 type-heading-3 group-hover:underline group-hover:decoration-1"
            v-html="story.title"
          />
          <span
            v-if="byline(story.authors)"
            data-part="byline"
            class="type-caption-1"
            >{{ byline(story.authors) }}</span
          >
        </a>
      </div>
    </div>
  </div>
</template>
