<script lang="ts" setup>
import { computed } from 'vue'
import FigureBlock from './FigureBlock.vue'
import VideoEmbed from './VideoEmbed.vue'

export interface MediaPairItem {
  /** Defaults to `image`. A `video` item renders the framed player. */
  type?: 'image' | 'video'
  /** Image URL, or a YouTube / Vimeo URL for a video. */
  url: string
  alt?: string
  caption?: string
  credits?: string
}

const props = withDefaults(
  defineProps<{
    /** Two items, side by side from 1024px and stacked below. */
    items?: MediaPairItem[]
    /** Optional heading above the pair. Rendered as HTML. */
    title?: string
  }>(),
  {
    items: () => [],
    title: '',
  },
)

const visibleItems = computed(() => props.items.filter((item) => item?.url))
</script>

<template>
  <div
    v-if="visibleItems.length"
    class="flex w-full flex-col items-center gap-sp-2xl"
  >
    <div class="flex w-full max-w-sp-scr-1440 flex-col gap-sp-xl">
      <h2
        v-if="title"
        data-part="title"
        class="type-subtitle-1"
        v-html="title"
      ></h2>

      <div data-part="row" class="flex flex-col gap-sp-l scr-1024:flex-row">
        <div
          v-for="(item, index) in visibleItems"
          :key="`${index}-${item.url}`"
          data-part="item"
          class="min-w-0 scr-1024:flex-1"
        >
          <VideoEmbed
            v-if="item.type === 'video'"
            :url="item.url"
            :caption="item.caption"
            :credits="item.credits"
          />
          <FigureBlock
            v-else
            :image="item.url"
            :alt="item.alt"
            :caption="item.caption"
            :credits="item.credits"
          />
        </div>
      </div>
    </div>
  </div>
</template>
