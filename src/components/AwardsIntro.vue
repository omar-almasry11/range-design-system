<script setup lang="ts">
/**
 * The awards page's opening statement: a Heading 1 line and a large lead
 * paragraph (Body 2), on the 1128px column.
 */
withDefaults(
  defineProps<{
    title?: string
    /** HTML. */
    bodyHtml?: string
  }>(),
  {
    title: '',
    bodyHtml: '',
  },
)
</script>

<template>
  <div class="flex flex-col gap-sp-l text-primary">
    <!-- Figma Awards page: Heading 1 title, Body 2 copy. -->
    <h2 v-if="title" class="type-heading-1">{{ title }}</h2>
    <div
      v-if="bodyHtml"
      class="type-body-2 [&_a]:underline [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
      v-html="bodyHtml"
    ></div>
  </div>
</template>
