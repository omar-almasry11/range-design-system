<template>
  <div class="flex items-center justify-center gap-sp-l">
    <button
      v-if="buttons.includes('facebook')"
      type="button"
      :class="[BUTTON, inverted ? TONE.inverted : TONE.default]"
      aria-label="Share on Facebook"
      @click="shareFacebook"
    >
      <span :class="[TOOLTIP, TOOLTIP_ON_HOVER]" aria-hidden="true"
        >Share on Facebook</span
      >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path
          d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
        />
      </svg>
    </button>

    <button
      v-if="buttons.includes('x')"
      type="button"
      :class="[BUTTON, inverted ? TONE.inverted : TONE.default]"
      aria-label="Share on X"
      @click="shareX"
    >
      <span :class="[TOOLTIP, TOOLTIP_ON_HOVER]" aria-hidden="true"
        >Share on X</span
      >
      <!-- Filled glyph: inherits the button's `color` through fill, not stroke -->
      <svg
        class="fill-current"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 256 256"
        aria-hidden="true"
      >
        <path
          d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z"
        />
      </svg>
    </button>

    <button
      v-if="buttons.includes('instagram')"
      type="button"
      :class="[BUTTON, inverted ? TONE.inverted : TONE.default]"
      :aria-label="copiedForInstagram ? 'Link copied!' : 'Share on Instagram'"
      @click="shareInstagram"
    >
      <span
        :class="[
          TOOLTIP,
          copiedForInstagram ? TOOLTIP_SHOWN : TOOLTIP_ON_HOVER,
        ]"
        aria-hidden="true"
      >
        {{ copiedForInstagram ? 'Link copied!' : 'Share on Instagram' }}
      </span>
      <svg
        class="fill-current"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 256 256"
        aria-hidden="true"
      >
        <path
          d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"
        />
      </svg>
    </button>

    <button
      v-if="buttons.includes('link')"
      type="button"
      :class="[BUTTON, inverted ? TONE.inverted : TONE.default]"
      :aria-label="copied ? 'Link copied!' : 'Copy link to clipboard'"
      @click="copyLink"
    >
      <span
        :class="[TOOLTIP, copied ? TOOLTIP_SHOWN : TOOLTIP_ON_HOVER]"
        aria-hidden="true"
      >
        {{ copied ? 'Link copied!' : 'Copy to clipboard' }}
      </span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path
          d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
        />
      </svg>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Which buttons to show. Defaults to all three. */
    buttons?: Array<'facebook' | 'x' | 'instagram' | 'link'>
    /** White icons for use on dark backgrounds. */
    inverted?: boolean
    /**
     * URL to share / copy. Defaults to `window.location.href` at click time
     * so it works correctly with client-side navigation.
     */
    url?: string
  }>(),
  {
    buttons: () => ['facebook', 'x', 'link'],
    inverted: false,
    url: undefined,
  },
)

/*
 * All buttons share these classes. The icon colour is driven by the button's
 * `color` via currentColor: stroked icons (Facebook, link) declare
 * `stroke="currentColor"` as attributes, the filled X and Instagram glyphs
 * use `fill-current`. `border-none` and `cursor-pointer` reset the global
 * `button` element defaults. `transition-colors duration-moderate` matches
 * CtaButton.
 */
const BUTTON =
  'group relative flex size-12 cursor-pointer items-center justify-center rounded-brd-round border-none p-sp-s transition-colors duration-moderate [&_svg]:stroke-[1.5px]'

// `inverted`: for dark backgrounds.
const TONE = {
  default: 'bg-neutral-200 text-neutral-600 hover:bg-white hover:text-primary',
  inverted: 'bg-white/10 text-white hover:bg-white hover:text-primary',
}

// The tooltip shows while its button is hovered, and stays up while it says
// "Link copied!".
const TOOLTIP =
  'pointer-events-none absolute bottom-[calc(100%+var(--spacing-sp-s))] left-1/2 -translate-x-1/2 rounded-brd-xs bg-primary px-sp-s py-sp-2xs type-subtitle-4 whitespace-nowrap text-white transition-opacity duration-moderate ease-[ease]'
const TOOLTIP_ON_HOVER = 'opacity-0 group-hover:opacity-100'
const TOOLTIP_SHOWN = 'opacity-100'

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

const copiedForInstagram = ref(false)
let instagramCopyTimer: ReturnType<typeof setTimeout> | null = null

function resolveUrl(): string {
  return (
    props.url ?? (typeof window !== 'undefined' ? window.location.href : '')
  )
}

function shareFacebook(): void {
  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(resolveUrl())}`,
    '_blank',
    'noopener,noreferrer',
  )
}

function shareX(): void {
  window.open(
    `https://x.com/intent/post?url=${encodeURIComponent(resolveUrl())}`,
    '_blank',
    'noopener,noreferrer',
  )
}

async function shareInstagram(): Promise<void> {
  // Instagram has no web share-intent URL, so the best we can do is copy the
  // link (for the user to paste into a DM/story/post) and open Instagram.
  try {
    await navigator.clipboard.writeText(resolveUrl())
    copiedForInstagram.value = true
    if (instagramCopyTimer) clearTimeout(instagramCopyTimer)
    instagramCopyTimer = setTimeout(() => {
      copiedForInstagram.value = false
    }, 2000)
  } catch {
    // Clipboard API unavailable — silently ignore
  }
  window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer')
}

async function copyLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(resolveUrl())
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Clipboard API unavailable — silently ignore
  }
}
</script>
