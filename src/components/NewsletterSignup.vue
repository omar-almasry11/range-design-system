<template>
  <div
    class="relative flex flex-col items-start justify-between gap-sp-l text-(color:--newsletter-ink) scr-1024:flex-row scr-1024:items-center"
    :class="VARIANT[variant].root"
  >
    <div
      v-if="title || $slots.title"
      data-part="title"
      :class="VARIANT[variant].title"
    >
      <slot name="title"><span v-html="title" /></slot>
    </div>

    <div class="relative w-full max-w-[360px]">
      <!-- Keeps the underline in place once HubSpot swaps the form for its
           thank-you message. -->
      <div
        v-if="submitted"
        data-part="placeholder"
        class="mt-sp-s flex h-[38px] w-full items-center border-b-2 border-(color:--newsletter-ink)"
        aria-hidden="true"
      ></div>

      <HubspotFormEmbed
        ref="embedRef"
        :class="VARIANT[variant].embed"
        class="newsletter-signup__embed [&_[data-part=target]]:relative [&_[data-part=target]]:h-[38px] [&_[data-part=target]]:w-full [&.is-submitted_[data-part=target]]:h-[7px]"
        skin="none"
        :portal-id="portalId"
        :form-id="formId"
        :target-id="targetId"
        :lazy="lazy"
        @ready="(formEl) => $emit('ready', formEl)"
        @submitted="onSubmitted"
      >
        <slot />
      </HubspotFormEmbed>

      <button
        v-if="submitted"
        type="button"
        data-part="reset"
        class="absolute right-0 bottom-sp-sm ml-[-50%] rounded-none border border-transparent bg-transparent p-0 pb-sp-sm hover:border-transparent hover:bg-transparent"
        @click="reset"
      >
        <span class="sr-only">{{ resetLabel }}</span>
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import HubspotFormEmbed from './HubspotFormEmbed.vue'

/**
 * - `footer`: white on the dark footer band.
 * - `inline`: the same single-line email form in primary ink, for light
 *   surfaces.
 */
export type NewsletterSignupVariant = 'footer' | 'inline'

// `--newsletter-ink` is the text, underline and (in the style block) the
// HubSpot field colour. Figma: Heading 3 in the footer, Heading 2 on the
// homepage band.
const VARIANT: Record<
  NewsletterSignupVariant,
  { root: string; title: string; embed: string }
> = {
  footer: {
    root: '[--newsletter-ink:#fff]',
    title: 'type-heading-3',
    embed: '',
  },
  inline: {
    root: '[--newsletter-ink:var(--color-primary)]',
    title: 'type-heading-2',
    embed: 'newsletter-signup__embed--inline',
  },
}

withDefaults(
  defineProps<{
    variant?: NewsletterSignupVariant
    /** Lead-in copy. Rendered as HTML so it can carry a `<br />`. */
    title?: string
    portalId?: string
    /** HubSpot newsletter form GUID. Empty renders the default slot. */
    formId?: string
    targetId?: string
    /** Defer js.hsforms.net until the form nears the viewport (default on). */
    lazy?: boolean
    /** Screen-reader text for the post-submit reset control. */
    resetLabel?: string
  }>(),
  {
    variant: 'footer',
    title: '',
    portalId: '45008460',
    formId: '',
    targetId: undefined,
    lazy: true,
    resetLabel: 'Sign up another email',
  },
)

const emit = defineEmits<{
  ready: [formEl: HTMLElement | null]
  submitted: [...args: unknown[]]
}>()

const embedRef = ref<InstanceType<typeof HubspotFormEmbed> | null>(null)
const submitted = ref(false)

function onSubmitted(...args: unknown[]) {
  submitted.value = true
  emit('submitted', ...args)
}

function reset() {
  submitted.value = false
  embedRef.value?.reset()
}

defineExpose({ reset })
</script>

<style scoped>
/* Kept: these rules style the form HTML that HubSpot's script injects into
   the embed (not our markup). The component's own elements use utilities. */
@reference "@css/design-system.css";

/* ── HubSpot form (single email field + inline submit) ───────────────────── */
.newsletter-signup__embed :deep(form) {
  @apply flex items-end justify-between;
}

.newsletter-signup__embed :deep(label[id*='label-email']) {
  @apply hidden;
}

.newsletter-signup__embed :deep(.hs_email) {
  @apply w-full shrink-0;
}

.newsletter-signup__embed :deep(.hs_email .input) {
  @apply w-full shrink-0 border-b-2 pb-sp-sm;
  border-color: var(--newsletter-ink);
}

.newsletter-signup__embed :deep(.hs_email input) {
  @apply h-[19px] w-[calc(100%-90px)] appearance-none border-none bg-transparent px-sp-s py-sp-2xs type-button focus:outline-hidden focus-visible:ring-transparent;
  color: var(--newsletter-ink);
}

.newsletter-signup__embed :deep(.hs_submit.hs-submit) {
  @apply ml-[-100%] h-[2.3rem] w-[80px] cursor-pointer;
}

.newsletter-signup__embed :deep(.hs_submit.hs-submit input) {
  @apply w-[100px] cursor-pointer type-caption-2 uppercase focus:outline-hidden focus-visible:ring-transparent;
  color: var(--newsletter-ink);
  background: none;
}

.newsletter-signup__embed :deep(.hs_error_rollup) {
  @apply hidden;
}

.newsletter-signup__embed :deep(.no-list.hs-error-msgs.inputs-list) {
  @apply absolute mt-sp-sm;
}

.newsletter-signup__embed :deep(.hs-error-msg) {
  @apply leading-none text-warning;
}

.newsletter-signup__embed--inline :deep(.hs-error-msg) {
  @apply text-error;
}

/* Consent sits under the underline, out of the flex row. */
.newsletter-signup__embed :deep(.legal-consent-container) {
  @apply absolute top-[45px] mb-sp-m;
}

.newsletter-signup__embed
  :deep(.legal-consent-container .hs-form-booleancheckbox-display p) {
  font-size: var(--type-subtitle-4) !important;
}

.newsletter-signup__embed :deep(.hs-form-booleancheckbox-display) {
  @apply flex flex-row;
}

.newsletter-signup__embed :deep(.hs-form-booleancheckbox-display input) {
  width: auto;
}

.newsletter-signup__embed :deep(.hs-form-booleancheckbox-display span) {
  margin-left: 0 !important;
}

.newsletter-signup__embed :deep(.submitted-message) {
  @apply absolute bottom-sp-ml;
}

.newsletter-signup__embed :deep(.submitted-message p) {
  color: var(--newsletter-ink);
}

.newsletter-signup__embed :deep(.submitted-message p:last-child) {
  @apply hidden;
}
</style>
