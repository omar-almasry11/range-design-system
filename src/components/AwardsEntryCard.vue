<script lang="ts" setup>
import sparkleIcon from './assets/icon-sparkle.svg'
import { computed } from 'vue'
import BaseImage from './BaseImage.vue'
import CtaButton from './CtaButton.vue'

export type AwardsEntryCardVariant = 'nominee' | 'winner'

/**
 * Nominee voting button state. `hidden` covers both "voting closed" and
 * "already voted for another nominee in this category".
 */
export type AwardsEntryVoteState = 'hidden' | 'open' | 'submitted'

export interface AwardsEntryCardItem {
  /** Nomination title (nominee) or winner name (winner). */
  title: string
  image?: string
  imageAlt?: string
  /** Plain-text description. */
  description?: string
  /** Trusted HTML description (rich text rendered upstream); wins over `description`. */
  descriptionHtml?: string
  /** Winner eyebrow, e.g. "2025". */
  year?: string
  /** Winner eyebrow, set in medium weight after the year. */
  category?: string
  /** Winner only: free-text list under the description. */
  honourableMentions?: string | null
  /** Partner page (nominee) or winner story (winner). */
  ctaHref?: string
}

const props = withDefaults(
  defineProps<
    AwardsEntryCardItem & {
      /**
       * `nominee` is the voting card: clamped copy, a secondary "Learn More"
       * and the vote button. `winner` is the results card: sparkle eyebrow,
       * optional "Winner:" label, honourable mentions and a primary
       * "Read Story" pinned to the bottom so cards in a row line up.
       */
      variant?: AwardsEntryCardVariant
      /** Overrides the variant's default CTA label. */
      ctaText?: string
      /** Winner only: prefixes the title, e.g. "Winner:". Empty hides it. */
      titleLabel?: string
      /** Nominee only. */
      voteState?: AwardsEntryVoteState
      headingLevel?: 'h2' | 'h3' | 'h4'
    }
  >(),
  {
    image: '',
    imageAlt: '',
    description: '',
    descriptionHtml: '',
    year: '',
    category: '',
    honourableMentions: '',
    ctaHref: '',
    variant: 'nominee',
    ctaText: '',
    titleLabel: 'Winner:',
    voteState: 'hidden',
    headingLevel: 'h3',
  },
)

defineEmits<{
  /** "Vote Now" clicked. The parent knows which nomination this card is. */
  vote: []
}>()

const isWinner = computed(() => props.variant === 'winner')

const label = computed(
  () => props.ctaText || (isWinner.value ? 'Read Story' : 'Learn More'),
)

const hasEyebrow = computed(
  () => isWinner.value && Boolean(props.year || props.category),
)

// Nominee: copy then actions, 24px apart. Winner: eyebrow then copy, with
// the copy column growing so the CTA can sit on the card's bottom edge.
const VARIANT: Record<
  AwardsEntryCardVariant,
  {
    root: string
    media: string
    copy: string
    text: string
    clamp: string
    actions: string
  }
> = {
  nominee: {
    root: 'items-center rounded-brd-sm p-sp-ml shadow-card scr-768:p-sp-l',
    media: 'rounded-brd-sm',
    copy: 'gap-sp-ml',
    text: 'flex-1 gap-sp-s',
    clamp: 'line-clamp-2',
    actions: '',
  },
  winner: {
    root: 'h-full rounded-brd-m p-sp-ml shadow-card',
    media: 'rounded-brd-s',
    copy: 'gap-sp-sm',
    text: '',
    clamp: '',
    actions: 'mt-auto',
  },
}
</script>

<template>
  <article
    class="flex w-full flex-col gap-sp-ml bg-white"
    :class="VARIANT[variant].root"
  >
    <div
      class="aspect-900/600 w-full shrink-0 overflow-hidden"
      :class="VARIANT[variant].media"
    >
      <BaseImage
        image-class="size-full object-cover"
        :url="image"
        :alt="imageAlt"
        :width="600"
        :height="400"
        sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 100vw"
      />
    </div>

    <div class="flex w-full grow flex-col gap-sp-ml">
      <p
        v-if="hasEyebrow"
        data-part="eyebrow"
        class="m-0 flex items-center gap-sp-sm type-caption-2 text-awards-gold uppercase"
      >
        <img class="size-[17px]" :src="sparkleIcon" alt="" aria-hidden="true" />
        <span>
          {{ year }}
          <span class="font-medium">{{ category }}</span>
        </span>
      </p>

      <div class="flex grow flex-col" :class="VARIANT[variant].copy">
        <div class="flex flex-col" :class="VARIANT[variant].text">
          <component
            :is="headingLevel"
            data-part="title"
            class="m-0 type-heading-3 text-primary"
            :class="VARIANT[variant].clamp"
          >
            <template v-if="isWinner && titleLabel">
              <span class="font-secondary font-medium">{{ titleLabel }}</span>{{
                ' '
              }}
            </template>
            <span class="font-primary font-normal">{{ title }}</span>
          </component>

          <p
            v-if="descriptionHtml"
            data-part="description"
            class="m-0 type-subtitle-3 text-neutral-600 [&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1 [&_p]:m-0"
            :class="VARIANT[variant].clamp"
            v-html="descriptionHtml"
          />
          <p
            v-else-if="description"
            data-part="description"
            class="m-0 type-subtitle-3 text-neutral-600"
            :class="VARIANT[variant].clamp"
          >
            {{ description }}
          </p>
        </div>

        <p
          v-if="isWinner && honourableMentions"
          data-part="mentions"
          class="m-0 type-subtitle-3 text-primary"
        >
          <span class="block font-medium">Honourable Mentions:</span>
          {{ honourableMentions }}
        </p>

        <div
          v-if="ctaHref || (!isWinner && voteState !== 'hidden')"
          class="flex w-full flex-col gap-sp-m"
          :class="VARIANT[variant].actions"
        >
          <CtaButton
            v-if="ctaHref"
            :href="ctaHref"
            :secondary="!isWinner"
            full-width
          >
            {{ label }}
          </CtaButton>

          <template v-if="!isWinner">
            <CtaButton
              v-if="voteState === 'submitted'"
              full-width
              disabled
              class="cursor-default opacity-40"
            >
              Vote Submitted!
            </CtaButton>
            <CtaButton
              v-else-if="voteState === 'open'"
              full-width
              @click="$emit('vote')"
            >
              Vote Now
            </CtaButton>
          </template>
        </div>
      </div>
    </div>
  </article>
</template>
