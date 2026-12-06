<script lang="ts" setup>
import { computed } from 'vue'
import VideoEmbed from './VideoEmbed.vue'

/**
 * `story` sits in the 75% editorial column with a left-aligned semibold
 * title and the responsive player. `inset` (offers, hotels) runs the full
 * row with a centred heading and the framed player inset 107px each side.
 */
export type VideoBlockVariant = 'story' | 'inset'

const props = withDefaults(
  defineProps<{
    url?: string
    /** Optional heading above the player. Rendered as HTML. */
    title?: string
    /**
     * Optional copy under the player, as an HTML string. Contentful rich text
     * goes through `documentToHtmlString` in the adapter first.
     */
    description?: string
    /** Caption under the player. Rendered as HTML. */
    caption?: string
    /** Credit under the caption. Rendered as HTML. */
    credits?: string
    variant?: VideoBlockVariant
    /** The iframe's accessible name. Defaults to the title, tags stripped. */
    videoTitle?: string
  }>(),
  {
    url: '',
    title: '',
    description: '',
    caption: '',
    credits: '',
    variant: 'story',
    videoTitle: '',
  },
)

const iframeTitle = computed(
  () => props.videoTitle || props.title.replace(/<[^>]*>/g, '').trim(),
)

const hasContent = computed(() =>
  Boolean(props.url || props.title || props.description),
)
</script>

<template>
  <div
    v-if="hasContent"
    class="relative flex w-full flex-col items-center"
    :data-variant="variant"
  >
    <div
      data-part="inner"
      class="flex w-full max-w-sp-scr-1440 flex-col gap-sp-ml"
      :class="variant === 'story' ? '' : 'items-center'"
    >
      <h3
        v-if="title"
        data-part="title"
        class="text-primary"
        :class="
          variant === 'story'
            ? 'font-primary leading-body font-semibold scr-320:text-lg scr-768:text-2xl'
            : 'text-center type-heading-2'
        "
        v-html="title"
      ></h3>

      <div class="flex w-full flex-col gap-sp-ml">
        <div
          v-if="url"
          data-part="player"
          class="w-full"
          :class="{ 'scr-1024:px-[107px]': variant === 'inset' }"
        >
          <VideoEmbed
            :url="url"
            :title="iframeTitle"
            :caption="caption"
            :credits="credits"
            :variant="variant === 'story' ? 'responsive' : 'framed'"
          />
        </div>

        <!-- A div, not the sources' <p>: rich-text HTML brings its own <p>s. -->
        <div
          v-if="description"
          data-part="description"
          class="[&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
          :class="
            variant === 'story'
              ? 'leading-body font-light text-primary'
              : 'type-body-3'
          "
          v-html="description"
        ></div>
      </div>
    </div>
  </div>
</template>
