<script setup lang="ts">
/**
 * The Range Best Awards hero: a full-bleed photo or looping video with the
 * awards badge overlapping its bottom edge into the band below
 * (AwardsStateBand). On desktop the two share one screen (hero ~53% of the
 * viewport height, band ~47%), so the badge is sized in vh.
 */
withDefaults(
  defineProps<{
    /** Background photo; used when there is no video. */
    image?: string
    /** Looping, muted background video. */
    video?: string
    /** The awards badge (logo art). */
    badge?: string
    badgeAlt?: string
  }>(),
  {
    image: '',
    video: '',
    badge: '',
    badgeAlt: '',
  },
)
</script>

<template>
  <div
    data-part="awards-hero"
    class="relative flex min-h-[clamp(292px,143.76px+39.53vw,713px)] items-end justify-center overflow-visible bg-cover bg-top after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-awards-dark after:content-[''] scr-768:bg-center scr-1024:min-h-[clamp(461px,53vh,714px)]"
    :style="!video && image ? { backgroundImage: `url(${image})` } : undefined"
  >
    <!-- Sizes follow the viewport (vw, and vh on desktop so the hero and the
         band below share one screen). The ::after closes the hairline between
         the hero and the dark band below. -->
    <video
      v-if="video"
      class="absolute inset-0 size-full object-cover object-top scr-768:object-center"
      :src="video"
      autoplay
      muted
      loop
      playsinline
    ></video>
    <div
      v-if="badge"
      data-part="badge"
      class="absolute bottom-[clamp(-72px,-20.62px-3.568vw,-34px)] left-1/2 z-2 aspect-[384.494/549.291] w-[clamp(146px,62.02px+22.39vw,384.494px)] -translate-x-1/2 scr-1024:bottom-[clamp(-56px,-6.5vh,-22px)] scr-1024:h-[clamp(220px,38vh,480px)] scr-1024:w-auto"
    >
      <img
        class="block size-full"
        :src="badge"
        :alt="badgeAlt"
        decoding="async"
      />
    </div>
  </div>
</template>
