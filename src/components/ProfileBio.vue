<script lang="ts" setup>
import { computed, useSlots } from 'vue'
import BaseImage from './BaseImage.vue'
import BetweenLinesDivider from '../internal/BetweenLinesDivider.vue'
import SocialFollowLinks from './SocialFollowLinks.vue'
import type { SocialNetwork } from './SocialFollowLinks.vue'

export type ProfileBioVariant = 'author' | 'advisor' | 'insider'

export interface ProfileBioSocialLink {
  /** Authors carry `x` and `instagram` today; any SocialFollowLinks network works. */
  platform: SocialNetwork
  href: string
}

const props = withDefaults(
  defineProps<{
    /**
     * `author` — /authors/<slug> header: portrait, name, location, social
     * links and an About block. `advisor` — advisor profile: banner, a
     * greyscale portrait overlapping it, name, agency + location and an
     * actions slot. `insider` — a story's "Our Insider" block between rules.
     */
    variant?: ProfileBioVariant
    /** Person's name. Rendered as HTML — Contentful names can carry entities. */
    name: string
    /** Portrait URL. */
    image?: string
    /** Portrait alt text; defaults to the name. */
    imageAlt?: string
    /** Small uppercase line above the name. Defaults to "Our Insider" for `insider`. */
    eyebrow?: string
    /** Agency / company line. `advisor` only. */
    organization?: string
    /** Location line (author location, advisor "State, Country"). */
    location?: string
    /**
     * Bio as HTML. `insider` renders it beside the portrait; `author` and
     * `advisor` render it in an "About" block under the header.
     */
    description?: string
    /** Heading of the About block. */
    aboutHeading?: string
    /** Social buttons. `author` only. */
    socialLinks?: ProfileBioSocialLink[]
    /** Full-width banner above the portrait. `advisor` only. */
    bannerImage?: string
    bannerAlt?: string
    /** Tag for the name. Defaults to h1, or h2 for `insider`. */
    headingLevel?: 'h1' | 'h2' | 'h3'
  }>(),
  {
    variant: 'author',
    image: '',
    imageAlt: '',
    eyebrow: undefined,
    organization: '',
    location: '',
    description: '',
    aboutHeading: 'About',
    socialLinks: () => [],
    bannerImage: '',
    bannerAlt: 'Range Banner Image',
    headingLevel: undefined,
  },
)

const slots = useSlots()

const nameTag = computed(
  () => props.headingLevel ?? (props.variant === 'insider' ? 'h2' : 'h1'),
)

const eyebrowText = computed(
  () => props.eyebrow ?? (props.variant === 'insider' ? 'Our Insider' : ''),
)

const portraitAlt = computed(() => props.imageAlt || props.name)

const socialNetworks = computed(() => props.socialLinks.map((l) => l.platform))
const socialUrls = computed(() =>
  Object.fromEntries(props.socialLinks.map((l) => [l.platform, l.href])),
)

const showAbout = computed(
  () => props.variant !== 'insider' && props.description.trim() !== '',
)

// Advisor banner: zoom its centre on narrow screens rather than letterboxing
// it: 150% wide up to 900px, 200% up to 670px. The two width ranges are
// written so they don't overlap, so neither depends on the other's order in
// the stylesheet.
const BANNER_ZOOM =
  '[@media(max-width:900px)]:h-auto [@media(max-width:900px)]:object-cover [@media(max-width:900px)_and_(not_(max-width:670px))]:w-[150%] [@media(max-width:900px)_and_(not_(max-width:670px))]:max-w-[150%] [@media(max-width:670px)]:w-[200%] [@media(max-width:670px)]:max-w-[200%]'
</script>

<template>
  <section
    v-if="variant === 'insider'"
    class="flex w-full flex-col items-center"
  >
    <!-- The Section around it owns the gutter and the space above and
         below. -->
    <div class="flex w-full justify-center">
      <BetweenLinesDivider
        :classes="['max-w-sp-scr-1440', 'py-sp-xl']"
        :paddings="[]"
      >
        <div
          class="flex flex-col items-center justify-center gap-sp-2xl px-sp-m py-0 scr-1024:flex-row scr-1024:gap-sp-3xl"
        >
          <BaseImage
            v-if="image"
            image-class="shrink-0 rounded-brd-round object-cover object-center size-[290px]"
            :url="image"
            :alt="portraitAlt"
            :width="290"
            :height="290"
            sizes="290px"
          />
          <div
            class="flex shrink-0 flex-col items-start gap-sp-m scr-1024:max-w-[580px] scr-1024:gap-sp-l"
          >
            <p
              v-if="eyebrowText"
              data-part="eyebrow"
              class="type-caption-2 uppercase"
            >
              {{ eyebrowText }}
            </p>
            <component :is="nameTag" class="type-heading-1" v-html="name" />
            <div
              v-if="description"
              data-part="description"
              class="type-subtitle-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:my-sp-m [&_p]:whitespace-pre-line"
              v-html="description"
            />
          </div>
        </div>
      </BetweenLinesDivider>
    </div>
  </section>

  <div v-else-if="variant === 'advisor'" class="w-full">
    <div
      class="flex w-full flex-col items-center gap-sp-2xl overflow-hidden pt-sp-l scr-1024:mt-sp-hd scr-1024:pt-sp-2xl"
    >
      <div
        v-if="slots.breadcrumbs"
        class="hidden w-full max-w-sp-scr-1440 pl-sp-m scr-1024:block min-[1148px]:pl-sp-2xl"
      >
        <slot name="breadcrumbs" />
      </div>
      <img
        v-if="bannerImage"
        data-part="banner"
        class="w-full"
        :class="BANNER_ZOOM"
        :src="bannerImage"
        :alt="bannerAlt"
      />
    </div>

    <section
      class="relative mt-[-30px] flex w-full flex-col items-center px-sp-m scr-1024:px-sp-l"
    >
      <div
        class="flex w-full max-w-inset flex-col items-center gap-sp-l scr-1024:flex-row"
      >
        <BaseImage
          v-if="image"
          image-class="shrink-0 rounded-brd-round object-cover object-center mt-[-100px] size-[270px] bg-neutral-400 grayscale"
          :url="image"
          :alt="portraitAlt"
          :width="270"
          :height="270"
          sizes="270px"
        />

        <div
          class="mt-[74px] flex w-4/5 flex-col items-center justify-between gap-sp-l scr-1024:flex-row scr-1024:gap-sp-s [@media(max-width:900px)]:mt-0"
        >
          <div class="flex flex-col gap-sp-s">
            <component
              :is="nameTag"
              class="m-0 text-center type-heading-2 text-primary scr-1024:text-left"
              v-html="name"
            />
            <p
              v-if="organization || location"
              class="m-0 text-center type-caption-2 text-primary uppercase scr-1024:text-left"
            >
              <span
                v-if="organization"
                data-part="organization"
                class="font-medium"
                >{{ organization }}</span
              >
              <span
                v-if="location"
                data-part="location"
                class="block font-normal"
              >
                {{ location }}</span
              >
            </p>
          </div>

          <div
            v-if="slots.actions"
            class="flex flex-col gap-sp-l scr-1024:flex-row"
          >
            <div class="self-end">
              <slot name="actions" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section
      v-if="showAbout"
      class="relative mb-sp-2xl flex w-full flex-col items-center px-sp-m scr-1024:mb-sp-3xl scr-1024:px-sp-l"
    >
      <div class="flex w-full max-w-inset flex-col gap-sp-l">
        <h3 class="type-subtitle-2 text-primary">
          {{ aboutHeading }}
        </h3>
        <div
          class="m-0 type-body-3 text-primary [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
          v-html="description"
        />
      </div>
    </section>
  </div>

  <section v-else class="relative flex w-full flex-col items-center">
    <!-- The Section around it owns the gutter and the space above and
         below. -->
    <div class="flex w-full max-w-content flex-col gap-sp-3xl">
      <div
        v-if="slots.breadcrumbs"
        class="hidden scr-1024:flex scr-1024:px-sp-l"
      >
        <slot name="breadcrumbs" />
      </div>

      <div class="flex w-full items-center justify-center">
        <div
          class="flex w-full max-w-inset flex-col items-center gap-sp-ml scr-1024:flex-row scr-1024:gap-sp-xl"
        >
          <BaseImage
            v-if="image"
            image-class="shrink-0 rounded-brd-round object-cover object-center size-[290px] bg-neutral-200"
            :url="image"
            :alt="portraitAlt"
            :width="290"
            :height="290"
            sizes="290px"
          />
          <div
            v-else
            class="size-[290px] shrink-0 rounded-brd-round bg-neutral-200 object-cover object-center"
          />

          <div class="flex flex-col gap-sp-m">
            <div class="flex flex-col gap-sp-s text-center scr-1024:text-left">
              <component :is="nameTag" class="type-heading-2" v-html="name" />
              <p
                v-if="location"
                data-part="location"
                class="type-caption-2 text-primary uppercase"
              >
                {{ location }}
              </p>
            </div>

            <div v-if="socialLinks.length" class="flex justify-center">
              <SocialFollowLinks
                :networks="socialNetworks"
                :urls="socialUrls"
                spacing="m"
              />
            </div>
          </div>
        </div>
      </div>

      <div v-if="showAbout" class="flex w-full items-center justify-center">
        <div class="flex w-full max-w-inset flex-col gap-sp-l">
          <h3 class="type-subtitle-2">{{ aboutHeading }}</h3>
          <div
            class="type-body-3 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
            v-html="description"
          />
        </div>
      </div>
    </div>
  </section>
</template>
