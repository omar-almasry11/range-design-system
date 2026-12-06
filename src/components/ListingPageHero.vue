<script lang="ts" setup>
import BreadcrumbTrail, {
  type BreadcrumbTrailItem,
} from './BreadcrumbTrail.vue'
import SectionHeading from './SectionHeading.vue'

/**
 * The top of a listing or directory page: breadcrumbs (desktop only) over
 * the page's h1 and an optional standfirst. Goes in the `heading` slot of a
 * `<Section space-top="page">`, which clears the fixed header and spaces the
 * heading from whatever follows (filters, a featured card, the results).
 */
withDefaults(
  defineProps<{
    /** The page's h1. Rendered as HTML — Contentful titles can carry entities. */
    title: string
    /** Optional standfirst under the title. Rendered as HTML. */
    subtitle?: string
    /** From the root to this page; hidden below 1024px. */
    breadcrumbs?: BreadcrumbTrailItem[]
  }>(),
  {
    subtitle: '',
    breadcrumbs: () => [],
  },
)
</script>

<template>
  <div class="flex w-full flex-col gap-sp-l">
    <BreadcrumbTrail
      v-if="breadcrumbs.length"
      :items="breadcrumbs"
      mobile="hide"
    />
    <SectionHeading :title="title" :subtitle="subtitle" title-tag="h1" />
  </div>
</template>
