<script lang="ts" setup>
export interface BreadcrumbTrailItem {
  label: string
  /** Omit for the current page; it then renders as plain text. */
  href?: string
}

const MOBILE = {
  // Collapse to "first / current" below 1024px.
  collapse: {
    root: '',
    item: 'max-scr-1024:[&:not(:first-child):not(:last-child)]:hidden',
  },
  hide: { root: 'max-scr-1024:hidden', item: '' },
}

withDefaults(
  defineProps<{
    /** Trail from the root to the current page; the last item is the current page. */
    items?: BreadcrumbTrailItem[]
    /**
     * Below 1024px: `collapse` keeps only the first and last crumbs,
     * `hide` hides the whole trail.
     */
    mobile?: 'collapse' | 'hide'
  }>(),
  {
    items: () => [],
    mobile: 'collapse',
  },
)
</script>

<template>
  <nav
    v-if="items.length"
    class="w-full self-stretch"
    :class="MOBILE[mobile].root"
    aria-label="Breadcrumb"
  >
    <ol
      class="m-0 flex w-full max-w-sp-scr-1440 list-none items-center gap-sp-sm p-0"
    >
      <li
        v-for="(item, i) in items"
        :key="`${item.label}-${i}`"
        class="flex gap-sp-sm type-caption-1 capitalize"
        :class="MOBILE[mobile].item"
      >
        <a
          v-if="item.href"
          class="hover:underline hover:decoration-1"
          :href="item.href"
          :aria-current="i === items.length - 1 ? 'page' : undefined"
          >{{ item.label }}</a
        >
        <span
          v-else
          :aria-current="i === items.length - 1 ? 'page' : undefined"
          >{{ item.label }}</span
        >
        <span v-if="i < items.length - 1" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>
