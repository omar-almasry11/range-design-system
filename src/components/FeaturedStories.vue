<script lang="ts" setup>
import { computed, getCurrentInstance } from 'vue'
import BaseImage from './BaseImage.vue'
import CtaButton from './CtaButton.vue'

export interface FeaturedStory {
  /** Headline shown on the card. */
  title: string
  href: string
  image?: string
  imageAlt?: string
  /** Pre-resolved eyebrow label — a destination, theme, advice or tag list. */
  category?: string
  /** Pre-resolved display names; rendered as "By A and B". */
  authors?: string[]
}

const props = withDefaults(
  defineProps<{
    stories?: FeaturedStory[]
    title?: string
    subtitle?: string
    linkText?: string
    linkUrl?: string
  }>(),
  {
    stories: () => [],
    title: '',
    subtitle: '',
    linkText: '',
    linkUrl: '',
  },
)

// Unique per instance so multiple galleries on a page don't collide.
const headingId = `featured-stories-${getCurrentInstance()?.uid ?? Date.now()}`
const hasLink = computed(() => Boolean(props.linkText && props.linkUrl))

const formatAuthors = (authors?: string[]) => {
  const named = (authors ?? []).filter(Boolean)
  if (!named.length) return ''
  if (named.length === 1) return `By ${named[0]}`
  return `By ${named.slice(0, -1).join(', ')} and ${named[named.length - 1]}`
}

// Figma homepage Stories Grid (27:1101). The component owns its internal
// rhythm only: the surrounding page decides how much room this section gets.
</script>

<template>
  <section
    v-if="stories.length"
    class="flex w-full flex-col gap-sp-l text-primary scr-1024:gap-sp-2xl"
    :aria-labelledby="title ? headingId : undefined"
  >
    <!-- Without a subtitle the link sits directly under the heading, and the
         descender room inside a line-height:1 title already reads as a gap. -->
    <header class="flex flex-col" :class="subtitle ? 'gap-sp-s' : 'gap-0'">
      <h2 v-if="title" :id="headingId" class="m-0 type-subtitle-1">
        {{ title }}
      </h2>

      <div
        class="flex flex-col items-start gap-sp-m scr-1024:flex-row scr-1024:items-center scr-1024:gap-sp-l"
        :class="{ '-mt-sp-s': !subtitle }"
      >
        <p v-if="subtitle" class="m-0 type-subtitle-3 text-pretty">
          {{ subtitle }}
        </p>

        <!-- One link, two placements: beside the intro on desktop, under the
             grid on mobile where a top-right control would be easy to miss.
             margin-left rather than space-between: the subtitle is often
             absent, and the link still has to sit hard right on its own. -->
        <CtaButton
          v-if="hasLink"
          class="max-scr-1024:hidden scr-1024:ml-auto scr-1024:flex-none"
          :href="linkUrl"
          :secondary="true"
        >
          {{ linkText }}
        </CtaButton>
      </div>
    </header>

    <!-- auto-fit caps the row at four but lets three stories share the full
         width rather than leaving a hole in a fixed fourth column. -->
    <ul
      class="m-0 flex list-none flex-col gap-sp-l p-0 scr-1024:grid scr-1024:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]"
    >
      <li v-for="story in stories" :key="story.href">
        <a
          class="grid grid-cols-[140px_1fr] gap-sp-m text-inherit no-underline scr-1024:grid-cols-[minmax(0,1fr)] scr-1024:gap-sp-l"
          :href="story.href"
        >
          <div
            class="aspect-square overflow-hidden bg-black/8 scr-1024:aspect-auto scr-1024:h-[540px]"
          >
            <BaseImage
              v-if="story.image"
              :url="story.image"
              :alt="story.imageAlt"
              image-class="block size-full object-cover object-center transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
              :width="900"
              sizes="(min-width: 1024px) 850px, 260px"
              quality="auto:best"
            />
          </div>

          <div class="flex flex-col justify-center gap-sp-s">
            <span v-if="story.category" class="type-caption-1 uppercase">
              {{ story.category }}
            </span>

            <!-- Figma: Heading 3. -->
            <h3
              class="m-0 type-heading-3 text-pretty hover:underline hover:decoration-1"
            >
              {{ story.title }}
            </h3>

            <p
              v-if="formatAuthors(story.authors)"
              class="m-0 type-caption-1 normal-case"
            >
              {{ formatAuthors(story.authors) }}
            </p>
          </div>
        </a>
      </li>
    </ul>

    <CtaButton
      v-if="hasLink"
      class="w-full scr-576:w-full scr-1024:hidden"
      :href="linkUrl"
      :secondary="true"
      :loadMore="true"
    >
      {{ linkText }}
    </CtaButton>
  </section>
</template>
