<script lang="ts" setup>
import NewTabIndicator from './NewTabIndicator.vue'
import type { AwardItem } from './awards.types'

const props = withDefaults(
  defineProps<{
    awards?: AwardItem[]
    /**
     * `full` shows level | award | tag with a rule above each row — the
     * year listing. `compact` shows the award text with its tag after it
     * ("…, Vol. 9") and no rules, for the featured carousel.
     */
    variant?: 'full' | 'compact'
  }>(),
  {
    awards: () => [],
    variant: 'full',
  },
)

const text = (award: AwardItem) =>
  props.variant === 'compact' && award.tag
    ? `${award.title}, ${award.tag}`
    : award.title

// No Figma styles for the rows: kept on the nearest classes (see S17).
// `full`: a rule above each row; on mobile the level moves above the award
// text and the tag stays on the right.
const ROW: Record<'full' | 'compact', string> = {
  full: 'border-t border-neutral-300 max-scr-768:flex-wrap max-scr-768:gap-x-sp-m max-scr-768:gap-y-sp-2xs',
  compact: '',
}

const LEVEL =
  'flex-[0_0_180px] type-caption-1 uppercase max-scr-768:basis-full max-scr-768:empty:hidden'
// Gibson 16 Regular at the body line height, as before.
const TITLE = 'min-w-0 flex-1 type-button leading-body text-pretty'
</script>

<template>
  <ul
    v-if="awards.length"
    class="m-0 flex w-full list-none flex-col p-0 text-primary"
  >
    <li
      v-for="award in awards"
      :key="award.id"
      class="flex items-center gap-sp-ml py-sp-m"
      :class="ROW[variant]"
    >
      <span
        v-if="variant === 'full' && award.level"
        data-part="level"
        :class="LEVEL"
      >
        {{ award.level }}
      </span>
      <!-- Keeps the award text in its column when a row has no level. -->
      <span
        v-else-if="variant === 'full'"
        data-part="level"
        :class="LEVEL"
        aria-hidden="true"
      />

      <a
        v-if="award.link"
        :href="award.link"
        data-part="title"
        class="text-inherit underline decoration-1 hover:no-underline"
        :class="TITLE"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ text(award) }}<NewTabIndicator />
      </a>
      <span v-else data-part="title" :class="TITLE">{{ text(award) }}</span>

      <span
        v-if="variant === 'full' && award.tag"
        data-part="tag"
        class="flex-none type-caption-1 whitespace-nowrap uppercase"
      >
        {{ award.tag }}
      </span>
    </li>
  </ul>
</template>
