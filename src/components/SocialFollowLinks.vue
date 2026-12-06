<script lang="ts" setup>
import { computed } from 'vue'
import type { Component } from 'vue'
import { Facebook, Instagram, Youtube } from 'lucide-vue-next'
import DynamicIcon from '../internal/DynamicIcon/DynamicIcon.vue'
import IconCircleButton from './IconCircleButton.vue'

export type SocialNetwork =
  'facebook' | 'instagram' | 'pinterest' | 'tiktok' | 'youtube' | 'x'

const props = withDefaults(
  defineProps<{
    /** Networks to show, in order. */
    networks?: SocialNetwork[]
    /**
     * Profile URLs per network. Missing entries fall back to Range's own
     * accounts. A network with no URL at all (e.g. `x`) is not rendered.
     */
    urls?: Partial<Record<SocialNetwork, string>>
    /**
     * Accessible names per network. Defaults to "Range on Facebook" for
     * Range's own accounts and the plain network name for custom URLs.
     */
    labels?: Partial<Record<SocialNetwork, string>>
    /** Icon circles for dark backgrounds. */
    inverted?: boolean
    /** Gap between icons: `s` 8px, `sm` 12px, `m` 16px. */
    spacing?: 's' | 'sm' | 'm'
  }>(),
  {
    networks: () => ['facebook', 'instagram', 'pinterest', 'tiktok', 'youtube'],
    urls: () => ({}),
    labels: () => ({}),
    inverted: false,
    spacing: 'sm',
  },
)

const GAP = { s: 'gap-sp-s', sm: 'gap-sp-sm', m: 'gap-sp-m' }

const RANGE_URLS: Partial<Record<SocialNetwork, string>> = {
  facebook: 'https://www.facebook.com/p/Range-by-Ensemble-61552552393045',
  instagram: 'https://www.instagram.com/rangebyensemble/',
  pinterest: 'https://ca.pinterest.com/rangebyensemble/',
  tiktok: 'https://www.tiktok.com/@rangebyensemble',
  youtube: 'https://www.youtube.com/@Range_by_Ensemble',
}

const NETWORK_NAMES: Record<SocialNetwork, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  pinterest: 'Pinterest',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  x: 'X',
}

// Lucide components where they exist; DynamicIcon illustrations otherwise.
const ICONS: Record<
  SocialNetwork,
  | { component: Component }
  | { illustration: { iconName: string; width?: number; height?: number } }
> = {
  facebook: { component: Facebook },
  instagram: { component: Instagram },
  youtube: { component: Youtube },
  x: { illustration: { iconName: 'x-illustration' } },
  pinterest: {
    illustration: { iconName: 'pinterest-illustration', width: 27, height: 27 },
  },
  tiktok: {
    illustration: { iconName: 'tiktok-illustration', width: 24, height: 24 },
  },
}

const items = computed(() =>
  props.networks.flatMap((network) => {
    const customUrl = props.urls[network]
    const url = customUrl ?? RANGE_URLS[network]
    if (!url) return []
    const label =
      props.labels[network] ??
      (customUrl
        ? NETWORK_NAMES[network]
        : `Range on ${NETWORK_NAMES[network]}`)
    return [{ network, url, label, icon: ICONS[network] }]
  }),
)
</script>

<template>
  <ul
    class="m-0 flex list-none flex-wrap items-center p-0"
    :class="GAP[spacing]"
  >
    <li v-for="item in items" :key="item.network" class="m-0 p-0">
      <IconCircleButton
        :href="item.url"
        :label="item.label"
        :inverted="inverted"
        new-tab
      >
        <DynamicIcon
          v-if="'illustration' in item.icon"
          :data="item.icon.illustration"
        />
        <component :is="item.icon.component" v-else aria-hidden="true" />
      </IconCircleButton>
    </li>
  </ul>
</template>
