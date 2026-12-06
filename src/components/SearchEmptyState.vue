<script lang="ts" setup>
withDefaults(
  defineProps<{
    /** The search the user ran, shown back to them. */
    query?: string
    /** True when that search matched nothing. */
    visible?: boolean
  }>(),
  {
    query: '',
    visible: false,
  },
)
</script>

<!--
  The "no results" message for an on-page search. SearchBar is only the input,
  so the section that filters the results renders this and decides when it
  shows.

  The role="status" wrapper stays in the DOM while hidden: screen readers only
  announce a live region reliably when its content changes, not when the
  region itself is inserted.

  No Figma frame: the nearest styles to the old 18 / 24px Light title and
  16px Regular hint (S26).
-->
<template>
  <div
    class="flex w-full flex-col items-center gap-sp-s text-center text-primary not-empty:pt-sp-ml not-empty:pb-sp-2xl"
    role="status"
  >
    <template v-if="visible">
      <!-- Decorative: a folded map with a pin. -->
      <svg
        class="mb-sp-s block flex-none"
        width="75"
        height="75"
        viewBox="0 0 75 75"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M41.95 46.81L30.92 54.51L18.75 46.34V17.75L30.92 25.92L43.09 17.75L55.26 25.92V35.35"
          stroke="#020617"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M30.92 54.5099V25.9199"
          stroke="#020617"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M43.09 34.93V17.75"
          stroke="#020617"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M48.9601 44.7199C50.8323 44.7199 52.3501 43.1932 52.3501 41.3099C52.3501 39.4266 50.8323 37.8999 48.9601 37.8999C47.0878 37.8999 45.5701 39.4266 45.5701 41.3099C45.5701 43.1932 47.0878 44.7199 48.9601 44.7199Z"
          stroke="#020617"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M57.42 41.31C57.42 44.65 53.15 50.98 50.68 54.37C49.83 55.54 48.08 55.54 47.23 54.37C44.75 50.98 40.49 44.65 40.49 41.31C40.49 36.6 44.28 32.78 48.96 32.78C53.64 32.78 57.43 36.6 57.43 41.31H57.42Z"
          stroke="#020617"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <p class="m-0 type-subtitle-3 wrap-anywhere scr-1024:type-body-3">
        No results for “{{ query.trim() }}”
      </p>
      <p class="m-0 type-button leading-body text-neutral-600">
        Try a different search, or check for typos.
      </p>
    </template>
  </div>
</template>
