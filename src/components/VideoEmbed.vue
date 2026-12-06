<script lang="ts" setup>
import { computed, ref } from 'vue'

/**
 * `framed` is the shared hotel / offer / two-up player: full width, 600px
 * minimum height and a hairline border. `responsive` is the story video
 * block: YouTube at a fixed 600px, Vimeo on a min-height ladder. `facade`
 * shows a poster and a play button and only mounts the iframe on click.
 */
export type VideoEmbedVariant = 'framed' | 'responsive' | 'facade'

const props = withDefaults(
  defineProps<{
    /**
     * Any YouTube (watch, shorts, youtu.be, embed) or Vimeo URL. Share links
     * are converted to their embed form; embed URLs pass through untouched,
     * query string included.
     */
    url?: string
    /** The iframe's accessible name, and the play button's label on `facade`. */
    title?: string
    /** Rendered as HTML under the player. */
    caption?: string
    /** Rendered as HTML under the caption. */
    credits?: string
    variant?: VideoEmbedVariant
    /**
     * `facade` only. Defaults to YouTube's own thumbnail for YouTube URLs;
     * Vimeo and other hosts need one passed, or the stage stays black.
     */
    poster?: string
  }>(),
  {
    url: '',
    title: '',
    caption: '',
    credits: '',
    variant: 'framed',
    poster: '',
  },
)

const emit = defineEmits<{
  /** The facade was clicked and the iframe is mounting. */
  play: []
}>()

const YOUTUBE_ID =
  /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/
const VIMEO_PAGE = /^https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/

const youtubeId = computed(() => props.url.match(YOUTUBE_ID)?.[1])

const embedUrl = computed(() => {
  const url = props.url.trim()
  if (!url) return ''
  if (/youtube\.com\/embed\/|player\.vimeo\.com\//.test(url)) return url
  if (youtubeId.value) return `https://www.youtube.com/embed/${youtubeId.value}`
  const vimeo = url.match(VIMEO_PAGE)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`
  return url
})

const isVimeo = computed(() => embedUrl.value.includes('vimeo'))

const posterUrl = computed(
  () =>
    props.poster ||
    (youtubeId.value
      ? `https://i.ytimg.com/vi/${youtubeId.value}/maxresdefault.jpg`
      : ''),
)

const iframeTitle = computed(() => props.title || 'Embedded video')

const playing = ref(false)

const autoplayUrl = computed(
  () =>
    `${embedUrl.value}${embedUrl.value.includes('?') ? '&' : '?'}autoplay=1`,
)

function play() {
  playing.value = true
  emit('play')
}

// Vimeo's player doesn't size itself, so it climbs a min-height ladder. The
// breakpoints are the story block's own, not the scr-* scale.
const VIMEO_LADDER =
  'min-h-[260px] min-[440px]:min-h-[320px] min-[640px]:min-h-[420px] min-[780px]:min-h-[520px] min-[980px]:min-h-[600px] min-[1100px]:min-h-[700px]'
</script>

<template>
  <figure v-if="embedUrl" class="relative m-0 flex flex-col gap-sp-s">
    <div
      v-if="variant === 'facade'"
      class="relative h-[169px] w-full overflow-hidden bg-black scr-768:h-[664px]"
    >
      <iframe
        v-if="playing"
        :src="autoplayUrl"
        :title="iframeTitle"
        class="size-full border-0"
        allow="
          accelerometer;
          autoplay;
          clipboard-write;
          encrypted-media;
          gyroscope;
          picture-in-picture;
        "
        allowfullscreen
      ></iframe>
      <button
        v-else
        type="button"
        class="relative block size-full cursor-pointer rounded-brd-round border-0 bg-transparent p-0 font-secondary text-black hover:bg-transparent! hover:text-white"
        :aria-label="title ? `Play video: ${title}` : 'Play video'"
        @click="play"
      >
        <img
          v-if="posterUrl"
          :src="posterUrl"
          alt=""
          class="size-full object-cover"
          loading="lazy"
        />
        <span class="absolute inset-0 flex items-center justify-center">
          <span
            class="flex size-12 items-center justify-center rounded-brd-round bg-white/90 scr-768:size-16"
          >
            <span
              class="ml-sp-2xs border-y-10 border-l-16 border-y-transparent border-l-[#231f20]"
            ></span>
          </span>
        </span>
      </button>
    </div>

    <iframe
      v-else
      class="w-full"
      :class="{
        'h-full min-h-[600px] border border-solid border-black':
          variant === 'framed',
        [VIMEO_LADDER]: variant === 'responsive' && isVimeo,
      }"
      :height="variant === 'responsive' && !isVimeo ? '600' : undefined"
      :src="embedUrl"
      :title="iframeTitle"
      frameborder="0"
      allow="
        accelerometer;
        clipboard-write;
        encrypted-media;
        gyroscope;
        picture-in-picture;
        web-share;
      "
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    ></iframe>

    <figcaption v-if="caption || credits" class="flex flex-col gap-sp-s">
      <div
        v-if="caption"
        data-part="caption"
        class="type-subtitle-4 text-primary [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        v-html="caption"
      ></div>
      <div
        v-if="credits"
        data-part="credits"
        class="type-caption-1 text-neutral-500 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
        v-html="credits"
      ></div>
    </figcaption>
  </figure>
</template>
