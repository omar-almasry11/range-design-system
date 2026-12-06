<script lang="ts" setup>
import { computed } from 'vue'

export interface EditorialTitleAuthor {
  name: string
  /** Author page, e.g. `/authors/<slug>`. Rendered as plain text when omitted. */
  href?: string
}

/**
 * - `story` — story/listicle opener: wide rhythm (32px, 64px from 768px),
 *             title drops to 48px at ≤1024px, room for dek and byline.
 * - `offer` — offer detail opener: tight 16px rhythm, eyebrow on the
 *             type-caption-3 scale, title keeps the type-display-3 scale.
 */
export type EditorialTitleVariant = 'story' | 'offer'

const props = withDefaults(
  defineProps<{
    /** Main heading. Rendered as HTML. */
    title?: string
    /** Uppercase kicker above the title (destination, theme…). Rendered as HTML. */
    eyebrow?: string
    /** Dek under the title. Rendered as HTML. */
    description?: string
    /** Partner name for partner-integrated content; renders "Range × Partner" above the eyebrow. */
    partnerName?: string
    /** Byline authors, joined with "and". The byline renders only when there is at least one. */
    authors?: EditorialTitleAuthor[]
    /** Pre-formatted date shown after the byline ("By … | date"). */
    date?: string
    variant?: EditorialTitleVariant
    headingLevel?: 'h1' | 'h2'
    /**
     * CSS max-width of the title, e.g. `'720px'`. Contentful lets editors
     * tune this per story. Defaults to 860px (`story`) / 856px (`offer`).
     */
    titleMaxWidth?: string
  }>(),
  {
    title: '',
    eyebrow: '',
    description: '',
    partnerName: '',
    authors: () => [],
    date: '',
    variant: 'story',
    headingLevel: 'h1',
    titleMaxWidth: undefined,
  },
)

const hasEyebrow = computed(() => !!props.eyebrow?.trim())
const bylineAuthors = computed(() => props.authors.filter((a) => a?.name))

// The kicker (partner mark, eyebrow) is Caption 3 in both variants.
// No Figma frame for the story opener (S36): title Display 3 with Display 4
// below 1024px (was a fixed 48px).
const VARIANT: Record<
  EditorialTitleVariant,
  { root: string; title: string; description: string }
> = {
  story: {
    root: 'gap-sp-l scr-768:gap-sp-2xl',
    title: 'px-sp-s max-scr-1024:type-display-4',
    description: 'max-scr-1024:px-sp-s',
  },
  offer: {
    root: 'max-w-sp-scr-1440 gap-sp-m text-center text-primary',
    title: 'mx-auto',
    description: '',
  },
}

const titleStyle = computed(() => ({
  maxWidth:
    props.titleMaxWidth ?? (props.variant === 'offer' ? '856px' : '860px'),
}))
</script>

<template>
  <header class="flex w-full flex-col" :class="VARIANT[variant].root">
    <p
      v-if="partnerName"
      data-part="partner"
      class="m-0 text-center type-caption-3 uppercase"
    >
      Range<br />x<br />{{ partnerName }}
    </p>

    <p
      v-if="hasEyebrow"
      data-part="eyebrow"
      class="m-0 text-center type-caption-3 uppercase"
      v-html="eyebrow"
    />

    <component
      :is="headingLevel"
      data-part="title"
      class="self-center text-center type-display-3"
      :class="VARIANT[variant].title"
      :style="titleStyle"
      v-html="title"
    />

    <!-- A div, not a <p>: the dek is rich text and may contain <p>s. -->
    <div
      v-if="description"
      data-part="description"
      class="max-w-[860px] self-center text-center type-body-2 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
      :class="VARIANT[variant].description"
      v-html="description"
    />

    <p
      v-if="bylineAuthors.length"
      data-part="byline"
      class="text-center type-caption-1"
    >
      By
      <template
        v-for="(author, i) in bylineAuthors"
        :key="`${author.name}-${i}`"
      >
        <template v-if="i > 0"> and </template>
        <a
          v-if="author.href"
          :href="author.href"
          class="underline hover:decoration-1"
          >{{ author.name }}</a
        >
        <span v-else>{{ author.name }}</span>
      </template>
      <template v-if="date">
        | <span>{{ date }}</span>
      </template>
    </p>
  </header>
</template>
