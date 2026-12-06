<script lang="ts" setup>
import { computed, getCurrentInstance } from 'vue'
import AwardList from './AwardList.vue'
import NewTabIndicator from './NewTabIndicator.vue'
import type { AwardYear } from './awards.types'

const props = withDefaults(
  defineProps<{
    year: AwardYear
    /**
     * Distance from the top of the viewport at which the year sticks — the
     * height of any fixed header above it. Any CSS length.
     */
    stickyTop?: string
  }>(),
  {
    stickyTop: '0px',
  },
)

const headingId = `award-year-${getCurrentInstance()?.uid ?? Date.now()}`

const countLabel = computed(() =>
  props.year.awardCount === 1 ? '1 award' : `${props.year.awardCount} awards`,
)
</script>

<template>
  <section
    class="flex w-full flex-col items-stretch gap-sp-ml border-t border-neutral-300 pb-sp-xl text-primary scr-768:flex-row scr-768:items-start scr-768:gap-sp-l scr-768:py-sp-2xl"
    :aria-labelledby="headingId"
    :style="{ '--award-year-sticky-top': stickyTop }"
  >
    <!-- Figma "In the Press": organisation names Heading 2. The rest has no
         Figma style and keeps its look on the nearest classes (see S17). -->
    <!-- Sticks while its year's awards scroll past, and is carried off by
         the section's bottom edge once they end. On mobile it is a bar
         pinned under the header. -->
    <div
      class="sticky top-(--award-year-sticky-top) z-1 flex flex-none flex-row-reverse items-baseline justify-between border-b border-neutral-300 bg-white py-sp-m scr-768:top-[calc(var(--award-year-sticky-top)+var(--spacing-sp-l))] scr-768:z-auto scr-768:flex-[0_0_180px] scr-768:flex-col scr-768:items-stretch scr-768:justify-start scr-768:gap-sp-m scr-768:border-b-0 scr-768:bg-transparent scr-768:py-0 scr-1024:basis-[276px]"
    >
      <p data-part="count" class="m-0 type-caption-1 uppercase">
        {{ countLabel }}
      </p>
      <h2 :id="headingId" class="m-0 type-heading-1">{{ year.year }}</h2>
    </div>

    <div
      class="flex min-w-0 flex-1 flex-col gap-sp-xl scr-768:gap-sp-2xl scr-1024:gap-sp-3xl"
    >
      <article
        v-for="organization in year.organizations"
        :key="organization.id"
        class="flex flex-col gap-sp-ml scr-768:gap-sp-l"
      >
        <div class="flex flex-col gap-sp-s">
          <h3 class="m-0 type-heading-2 text-balance">
            <a
              v-if="organization.link"
              :href="organization.link"
              class="text-inherit underline decoration-1 hover:no-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ organization.name }}<NewTabIndicator size="heading" />
            </a>
            <template v-else>{{ organization.name }}</template>
          </h3>
          <p
            v-if="organization.description"
            class="m-0 max-w-[727px] type-button leading-body text-pretty"
          >
            {{ organization.description }}
          </p>
        </div>
        <AwardList :awards="organization.awards" />
      </article>
    </div>
  </section>
</template>
