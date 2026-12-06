<script lang="ts" setup>
/**
 * "Get in touch with {name}" at the end of an advisor's profile: a small
 * greyscale portrait over the heading on a cream panel, with the contact
 * action (a CtaModalForm on the site) in the default slot.
 */
withDefaults(
  defineProps<{
    heading?: string
    image?: string
    imageAlt?: string
  }>(),
  {
    heading: '',
    image: '',
    imageAlt: '',
  },
)
</script>

<template>
  <div
    class="mx-auto flex w-full max-w-[1128px] flex-col items-center gap-sp-l rounded-[40px] bg-accent px-sp-m py-sp-3xl text-center text-primary"
  >
    <img
      v-if="image"
      class="size-25 rounded-brd-round object-cover grayscale"
      :src="image"
      :alt="imageAlt"
      loading="lazy"
    />
    <h2 v-if="heading" class="m-0 type-heading-1">
      {{ heading }}
    </h2>
    <slot />
  </div>
</template>
