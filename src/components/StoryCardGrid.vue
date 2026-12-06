<template>
  <div class="relative flex w-full flex-col items-center">
    <ul
      v-if="items.length"
      data-part="list"
      class="m-0 flex w-full max-w-sp-scr-1440 list-none p-0"
      :class="[parts.list, columnParts?.list]"
    >
      <template v-for="(story, index) in items" :key="`${index}-${story.href}`">
        <li
          data-part="item"
          class="shrink cursor-pointer overflow-hidden"
          :class="[parts.item, columnParts?.item]"
        >
          <!-- Whole-card link, unless a tag is itself a link: anchors can't
               nest, so the image and title then link separately. -->
          <component
            :is="hasTagLinks(story) ? 'div' : 'a'"
            data-part="card"
            class="text-inherit no-underline"
            :class="parts.card"
            :href="hasTagLinks(story) ? undefined : story.href"
          >
            <component
              :is="hasTagLinks(story) ? 'a' : 'div'"
              data-part="media"
              class="block overflow-hidden bg-neutral-400"
              :class="[parts.media, columnParts?.media]"
              :href="hasTagLinks(story) ? story.href : undefined"
              :tabindex="hasTagLinks(story) ? -1 : undefined"
              :aria-hidden="hasTagLinks(story) ? 'true' : undefined"
            >
              <BaseImage
                image-class="h-full w-full object-cover object-center transition-[filter] duration-[1s] ease-[ease] hover:brightness-[.6]"
                :url="story.image"
                :alt="story.imageAlt"
                :width="imageAttrs.width"
                :sizes="imageAttrs.sizes"
                quality="auto:best"
              />
            </component>

            <div class="flex flex-col" :class="[parts.body, columnParts?.body]">
              <p
                v-if="story.tags?.length || story.category"
                data-part="category"
                class="m-0 type-caption-1 uppercase"
              >
                <template v-if="story.tags?.length">
                  <template
                    v-for="(tag, tagIndex) in story.tags"
                    :key="`${tagIndex}-${tag.label}`"
                  >
                    <a
                      v-if="tag.href"
                      class="hover:underline hover:decoration-1"
                      :href="tag.href"
                      >{{ tag.label }}</a
                    >
                    <span v-else>{{ tag.label }}</span>
                    <span
                      v-if="tagIndex < story.tags.length - 1"
                      aria-hidden="true"
                      >{{ ' • ' }}</span
                    >
                  </template>
                </template>
                <template v-else>{{ story.category }}</template>
              </p>

              <!-- Inside the whole-card link the title underlines when
                   hovered; with tag links, its own link does (unless the
                   title carries markup). -->
              <component
                :is="headingLevel"
                data-part="title"
                class="m-0 in-[a]:hover:underline in-[a]:hover:decoration-1"
                :class="parts.title"
              >
                <a
                  v-if="hasTagLinks(story)"
                  class="[&:not(:has(>*)):hover]:underline [&:not(:has(>*)):hover]:decoration-1"
                  :href="story.href"
                  v-html="story.title"
                />
                <span v-else v-html="story.title" />
              </component>

              <p
                v-if="formatAuthors(story.authors)"
                data-part="byline"
                class="m-0 type-caption-1"
                :class="parts.byline"
              >
                {{ formatAuthors(story.authors) }}
              </p>
            </div>
          </component>
        </li>

        <li
          v-if="$slots.insert && index === insertIndex"
          data-part="insert"
          class="w-full basis-full"
        >
          <slot name="insert" />
        </li>
      </template>
    </ul>

    <slot v-else name="empty" />

    <div
      v-if="hasMore"
      data-part="footer"
      class="mt-sp-l flex w-full justify-center"
    >
      <CtaButton
        secondary
        load-more
        :disabled="loading"
        :aria-busy="loading"
        @click="onLoadMore"
      >
        {{ loading ? loadingLabel : loadMoreLabel }}
      </CtaButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'
import CtaButton from './CtaButton.vue'
import type { FeaturedStory } from './FeaturedStories.vue'

export interface StoryCardTag {
  label: string
  /** When set the tag is a link (e.g. a filtered listing). */
  href?: string
}

export interface StoryCardItem extends FeaturedStory {
  /** Headline. Rendered as HTML — Contentful titles can carry markup. */
  title: string
  /**
   * Eyebrow tags, joined with " • ". Takes precedence over `category`. A tag
   * with an `href` makes the card link its image and title separately.
   */
  tags?: StoryCardTag[]
}

export type StoryCardGridVariant = 'square' | 'portrait' | 'list'

const props = withDefaults(
  defineProps<{
    items?: StoryCardItem[]
    /**
     * `square` stacks a square image over the copy (2 or 3 per row on
     * desktop), title in Heading 1: Figma's two-up story cards (Range
     * Recommends). `portrait` is Figma's story grid card: a 4:5 image, title
     * in Heading 3, 3 per row on desktop (2 with `columns: 2`). `list` is a row of thumbnail + copy with a rule under each
     * story (1 or 2 per row on desktop).
     */
    variant?: StoryCardGridVariant
    /**
     * Desktop (≥1024px) columns. `square`: 2 (default) or 3. `list`: 1
     * (default) or 2. Mobile is always a single column.
     */
    columns?: 1 | 2 | 3
    /** Match the page outline; the story titles are headings. */
    headingLevel?: 'h2' | 'h3' | 'h4'
    /**
     * Render the `insert` slot (e.g. an in-page ad) as a full-width row
     * after this many stories — or after the last one if there are fewer.
     */
    insertAfter?: number
    /** Show the load-more button. The parent fetches and appends items. */
    hasMore?: boolean
    /** Disables the button and swaps its label while a page is loading. */
    loading?: boolean
    loadMoreLabel?: string
    loadingLabel?: string
  }>(),
  {
    items: () => [],
    variant: 'square',
    columns: undefined,
    headingLevel: 'h3',
    insertAfter: undefined,
    hasMore: false,
    loading: false,
    loadMoreLabel: 'Show More',
    loadingLabel: 'Loading...',
  },
)

const emit = defineEmits<{
  loadMore: []
}>()

const resolvedColumns = computed(() => {
  // Out-of-range values clamp to the variant's nearest supported count.
  if (props.variant === 'list') return (props.columns ?? 1) >= 2 ? 2 : 1
  if (props.variant === 'portrait') return props.columns === 2 ? 2 : 3
  return props.columns === 3 ? 3 : 2
})

// Square boxes with object-cover on landscape sources are height-bound, so
// they sample ~1.5-1.8x their CSS width; these match the production values.
const imageAttrs = computed(() => {
  if (props.variant === 'list') return { width: 450, sizes: '280px' }
  if (props.variant === 'portrait')
    return { width: 900, sizes: '(min-width: 1024px) 440px, 92vw' }
  if (resolvedColumns.value === 3)
    return { width: 900, sizes: '(min-width: 1024px) 700px, 92vw' }
  return { width: 900, sizes: '(min-width: 1024px) 800px, 100vw' }
})

const insertIndex = computed(() =>
  props.insertAfter === undefined
    ? -1
    : Math.min(props.insertAfter, props.items.length) - 1,
)

const hasTagLinks = (story: StoryCardItem) =>
  Boolean(story.tags?.some((tag) => tag.href))

const formatAuthors = (authors?: string[]) => {
  const named = (authors ?? []).filter(Boolean)
  if (!named.length) return ''
  if (named.length === 1) return `By ${named[0]}`
  return `By ${named.slice(0, -1).join(', ')} and ${named[named.length - 1]}`
}

const onLoadMore = () => {
  if (!props.loading) emit('loadMore')
}

type Parts = {
  list: string
  item: string
  card: string
  media: string
  body: string
  title: string
  byline: string
}

// The root owns the grid and card internals only; section padding is the
// page's.
const VARIANT: Record<StoryCardGridVariant, Parts> = {
  square: {
    list: 'flex-col flex-wrap gap-sp-l scr-1024:flex-row',
    item: 'grow',
    card: 'block',
    media: 'mb-sp-ml aspect-square w-full',
    body: 'gap-sp-m',
    title: 'type-heading-1',
    byline: '',
  },
  // Figma's story grid: 4:5 image, 48px to the copy; category, 16px, title in
  // Heading 3, 32px, byline; cards 32px apart, rows 48px.
  portrait: {
    list: 'flex-col gap-x-sp-l gap-y-sp-xl scr-1024:flex-row scr-1024:flex-wrap',
    item: 'w-full grow-0',
    card: 'block',
    media: 'mb-sp-ml aspect-[4/5] w-full scr-1024:mb-sp-xl',
    body: 'gap-sp-m',
    title: 'type-heading-3',
    byline: 'mt-sp-m',
  },
  // A rule under each story; the last one has none. Title: Figma's mobile
  // story list is Heading 3.
  list: {
    list: '',
    item: 'w-full grow border-b border-primary last:border-b-0',
    card: 'flex flex-row gap-sp-m scr-1024:gap-sp-xl',
    media: 'aspect-square h-[134px] shrink-0 scr-1024:h-[140px]',
    body: 'w-7/10 justify-evenly gap-sp-m',
    title: 'type-heading-3 scr-768:type-heading-2',
    byline: '',
  },
}

type ColumnParts = Pick<Parts, 'list' | 'item' | 'media' | 'body'>

const COLUMNS: Record<
  StoryCardGridVariant,
  Partial<Record<1 | 2 | 3, ColumnParts>>
> = {
  square: {
    // Two per row: a 96px row gap when a list wraps past the first row.
    2: {
      list: 'scr-1024:gap-y-sp-3xl',
      item: 'scr-1024:basis-[40%]',
      media: 'scr-1024:mb-sp-xl',
      body: '',
    },
    3: {
      list: '',
      item: 'w-full pb-sp-s scr-1024:basis-[30%]',
      media: '',
      body: '',
    },
  },
  portrait: {
    2: {
      list: '',
      item: 'scr-1024:basis-[calc((100%-var(--spacing-sp-l))/2)]',
      media: '',
      body: '',
    },
    3: {
      list: '',
      item: 'scr-1024:basis-[calc((100%-2*var(--spacing-sp-l))/3)]',
      media: '',
      body: '',
    },
  },
  list: {
    1: {
      list: 'flex-col gap-sp-l scr-1024:gap-sp-xl',
      item: 'pb-sp-l',
      media: '',
      body: 'scr-1024:w-1/2',
    },
    // Desktop: the left card of the last row loses its rule too.
    2: {
      list: 'flex-row flex-wrap justify-between gap-sp-xl',
      item: 'pb-sp-xl scr-1024:w-[47%] scr-1024:[&:nth-child(odd):nth-last-child(2)]:border-b-0 scr-1024:[&:nth-child(odd):nth-last-child(2)]:pb-0',
      media: '',
      body: 'scr-1024:w-[calc(100%-180px)]',
    },
  },
}

const parts = computed(() => VARIANT[props.variant])
const columnParts = computed(
  () => COLUMNS[props.variant][resolvedColumns.value],
)
</script>
