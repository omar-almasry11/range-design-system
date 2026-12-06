<script lang="ts">
let uid = 0
</script>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import CtaButton from './CtaButton.vue'
import HubspotFormEmbed from './HubspotFormEmbed.vue'
import type { CtaModalFormOptions } from './CtaModalForm.types'

/**
 * A CTA button that opens a Preline overlay holding a HubSpot form.
 *
 * The overlay is driven by Preline's `data-hs-overlay` attributes, exactly as
 * the CallToActionModalForm family did; HubSpot loading is delegated to
 * HubspotFormEmbed (which calls `mainStore.setHubspotFormConfig`). Each
 * instance gets its own overlay and form ids, so several can share a page.
 */
const props = withDefaults(
  defineProps<
    CtaModalFormOptions & {
      /** Label on the trigger button. */
      buttonText: string
      /** DOM id of the overlay. Defaults to a unique generated id. */
      modalId?: string
      /** DOM id HubSpot renders into. Defaults to `<modalId>-form`. */
      formTargetId?: string
    }
  >(),
  {
    portalId: '45008460',
    title: '',
    description: '',
    variant: 'solid',
    headerStyle: 'plain',
    size: 'default',
    hiddenFields: () => ({}),
    loadOn: 'click',
    modalId: undefined,
    formTargetId: undefined,
  },
)

const emit = defineEmits<{
  /** The trigger was clicked (the overlay is opening). */
  open: [event: MouseEvent]
  /** HubSpot's form element, once rendered and hidden fields applied. */
  ready: [formEl: HTMLElement | null]
  /** HubSpot's onFormSubmitted arguments, passed through. */
  submitted: [...args: unknown[]]
}>()

const fallbackId = `cta-modal-form-${++uid}`
const overlayId = computed(() => props.modalId || fallbackId)
const labelId = computed(() => `${overlayId.value}-label`)
const targetId = computed(() => props.formTargetId || `${overlayId.value}-form`)

/** The form is only mounted (and HubSpot's script fetched) once active. */
const formActive = ref(props.loadOn === 'mount')

const triggerClasses: Record<NonNullable<typeof props.variant>, string> = {
  solid: 'normal-case!',
  // The source trigger was 54px tall (42px ≤500px): a non-flex button whose
  // line box came from the arrow's 3.5rem line-height. CtaButton is
  // inline-flex, so the height is set outright.
  arrow:
    'border-primary! px-10! min-h-[54px]! text-body-3 font-normal normal-case! max-scr-576:min-h-[42px]! max-scr-576:pl-sp-ml! max-scr-576:pr-sp-ml! max-scr-576:text-[1rem] max-scr-576:font-light',
  large: '',
}

// Placement within the parent's flex row.
const ROOT: Record<NonNullable<typeof props.variant>, string> = {
  solid: '',
  arrow: 'self-end max-scr-576:self-start',
  large: 'self-center',
}

const HEADER: Record<
  NonNullable<typeof props.headerStyle>,
  { title: string; description: string }
> = {
  // No Figma frame for the plain header: kept as it was (see S20): Fields
  // Medium at 36px on a fixed 40px line, also at the smaller phone size.
  plain: {
    title:
      'font-primary text-4xl leading-[2.5rem] font-medium text-primary max-scr-576:text-heading-3',
    description: 'mt-sp-2xs mb-sp-m text-primary',
  },
  // Figma Contact Modal: Heading 1 over Subtitle 3.
  display: {
    title: 'max-w-[410px] type-heading-2 text-primary scr-576:type-heading-1',
    description: 'mt-sp-sm mb-sp-xl type-subtitle-3 text-primary',
  },
}

// `--wide` anchors the longer trip-planning form's rules in the style block.
const FORM: Record<NonNullable<typeof props.size>, string> = {
  default: '',
  wide: 'cta-modal-form__form--wide',
}

function onTriggerClick(event: MouseEvent) {
  formActive.value = true
  emit('open', event)
}

function applyHiddenFields(formEl: HTMLElement | null) {
  if (!formEl) return
  for (const [name, value] of Object.entries(props.hiddenFields)) {
    const input = formEl.querySelector<HTMLInputElement>(`[name="${name}"]`)
    if (input) {
      input.value = value
      // HubSpot tracks values in its own state; a bare `.value` write is
      // reset on its next render unless the events fire too.
      input.dispatchEvent(new Event('input', { bubbles: true }))
      input.dispatchEvent(new Event('change', { bubbles: true }))
    }
    const wrapper = formEl.querySelector<HTMLElement>(`.hs_${name}`)
    if (wrapper) wrapper.style.display = 'none'
  }
}

function onReady(formEl: HTMLElement | null) {
  applyHiddenFields(formEl)
  emit('ready', formEl)
}

function onSubmitted(...args: unknown[]) {
  emit('submitted', ...args)
}

onMounted(() => {
  // Overlays mounted after page load need Preline to bind their toggles.
  window.HSStaticMethods?.autoInit?.(['overlay'])
})
</script>

<template>
  <div :class="ROOT[variant]">
    <CtaButton
      :large="variant === 'large'"
      :inverted="variant === 'arrow'"
      :full-width="variant !== 'large'"
      :class="triggerClasses[variant]"
      aria-haspopup="dialog"
      aria-expanded="false"
      :aria-controls="overlayId"
      :data-hs-overlay="`#${overlayId}`"
      @click="onTriggerClick"
    >
      {{ buttonText }}
      <span
        v-if="variant === 'arrow'"
        data-part="arrow"
        class="ml-sp-ml inline-block align-middle leading-[3.5rem] max-scr-576:ml-sp-s max-scr-576:self-start max-scr-576:leading-[2.5rem]"
        aria-hidden="true"
      >
        <svg
          class="max-scr-576:m-0 max-scr-576:h-[15px]"
          xmlns="http://www.w3.org/2000/svg"
          width="42"
          height="24"
          viewBox="0 0 42 24"
          fill="none"
        >
          <path
            d="M41.0607 13.0607C41.6464 12.4749 41.6464 11.5251 41.0607 10.9393L31.5147 1.3934C30.9289 0.807611 29.9792 0.807611 29.3934 1.3934C28.8076 1.97919 28.8076 2.92893 29.3934 3.51472L37.8787 12L29.3934 20.4853C28.8076 21.0711 28.8076 22.0208 29.3934 22.6066C29.9792 23.1924 30.9289 23.1924 31.5147 22.6066L41.0607 13.0607ZM0 13.5L40 13.5V10.5L0 10.5L0 13.5Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </CtaButton>

    <div
      :id="overlayId"
      class="hs-overlay pointer-events-none fixed inset-s-0 top-0 z-80 hidden size-full overflow-x-hidden overflow-y-auto max-scr-576:pb-[250px]!"
      role="dialog"
      tabindex="-1"
      :aria-labelledby="labelId"
    >
      <div
        class="hs-overlay-animation-target m-sp-sm flex min-h-[calc(100%-3.5rem)] scale-95 items-center opacity-0 transition-all duration-base ease-in-out scr-576:mx-auto scr-576:w-full hs-overlay-open:scale-100 hs-overlay-open:opacity-100"
        :class="size === 'wide' ? 'scr-576:max-w-208' : 'scr-576:max-w-xl'"
      >
        <div
          class="pointer-events-auto relative flex w-full flex-col rounded-brd-sm border border-gray-200 bg-white p-sp-l shadow-card"
        >
          <div class="flex justify-between px-sp-m pt-sp-sm">
            <h2
              :id="labelId"
              :class="HEADER[headerStyle].title"
              v-html="title"
            />
            <!-- A white pill squeezed to 32px, as the sources drew it: the
                 X sits right of centre on a 1.5px stroke. -->
            <button
              type="button"
              class="inline-flex size-8 items-center justify-center gap-x-sp-s rounded-full border border-transparent bg-white pt-0 pr-sp-m pb-2 pl-6 font-secondary text-black hover:bg-transparent hover:text-primary focus:bg-neutral-200 focus:outline-none max-scr-576:absolute max-scr-576:top-sp-ml max-scr-576:right-sp-ml"
              aria-label="Close"
              :data-hs-overlay="`#${overlayId}`"
            >
              <span class="sr-only">Close</span>
              <svg
                class="size-4 shrink-0 stroke-[1.5px]"
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <div
            class="max-h-[800px] overflow-y-auto p-sp-m pt-0 [-webkit-overflow-scrolling:touch]"
          >
            <p
              v-if="description"
              data-part="description"
              class="[&_a:not(:has(>*)):hover]:underline [&_a:not(:has(>*)):hover]:decoration-1"
              :class="HEADER[headerStyle].description"
              v-html="description"
            />
            <HubspotFormEmbed
              v-if="formActive"
              class="cta-modal-form__form"
              :class="FORM[size]"
              skin="none"
              :portal-id="portalId"
              :form-id="formId"
              :target-id="targetId"
              @ready="onReady"
              @submitted="onSubmitted"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Kept: these rules style the form HTML that HubSpot's script injects into
   the dialog (not our markup). The component's own elements use utilities. */
@reference "@css/design-system.css";

/* ── HubSpot skin ─────────────────────────────────────────────────────────
   The underline skin shared by every CallToActionModalForm variant. HubSpot
   renders after mount, so every rule reaches in with :deep(). */
.cta-modal-form__form :deep(.hs-fieldtype-text) {
  display: block !important;
  @apply mb-sp-ml h-8 max-scr-576:mb-sp-m;
}

.cta-modal-form__form :deep(.hs-fieldtype-text input) {
  display: block !important;
  @apply w-full border-b-2 border-primary;
}

.cta-modal-form__form :deep(.hs-fieldtype-select) {
  display: block !important;
  @apply mb-sp-ml;
}

/* Generalises the sources' `#message-<field-guid>` selectors. */
.cta-modal-form__form :deep(.hs-fieldtype-textarea textarea) {
  display: block !important;
  border-width: 0 0 2px !important;
  @apply mb-sp-ml w-full border-solid border-primary font-secondary;
}

.cta-modal-form__form :deep(.hs-form-field label) {
  @apply font-secondary;
}

.cta-modal-form__form :deep(.hs-form-checkbox-display input) {
  appearance: menulist-button !important;
  margin-right: var(--spacing-sp-sm) !important;
  margin-bottom: var(--spacing-sp-sm) !important;
}

.cta-modal-form__form :deep(.hs-form-checkbox-display span) {
  margin-top: var(--spacing-sp-ml) !important;
}

.cta-modal-form__form :deep(.hs_travel_interest),
.cta-modal-form__form :deep(.hs-travel_interest) {
  margin-bottom: var(--spacing-sp-ml) !important;
}

.cta-modal-form__form :deep(.hs-form-booleancheckbox input) {
  appearance: menulist-button !important;
  margin-top: var(--spacing-sp-xs) !important;
  margin-right: var(--spacing-sp-sm) !important;
}

.cta-modal-form__form :deep(.hs-submit input) {
  padding: var(--spacing-sp-s) !important;
  @apply rounded-brd-m bg-primary text-white;
}

/* Per-field errors stay hidden until mainStore flags a submit attempt. */
.cta-modal-form__form :deep(.hs-error-msgs) {
  @apply type-subtitle-4 text-error;
}

.cta-modal-form__form :deep(.hs-form-field .hs-error-msgs) {
  @apply hidden;
}

.cta-modal-form__form
  :deep(form.submit-attempted .hs-form-field .hs-error-msgs) {
  @apply block;
}

.cta-modal-form__form :deep(.hs_recaptcha),
.cta-modal-form__form :deep(.hs_submit) {
  @apply mt-sp-m;
}

.cta-modal-form__form :deep(.hs_submit) {
  @apply max-scr-576:mt-sp-s;
}

/* size="wide": the longer trip-planning form's column and row rhythm. */
.cta-modal-form__form--wide :deep(.form-columns-1),
.cta-modal-form__form--wide :deep(.form-columns-2),
.cta-modal-form__form--wide :deep(.form-columns-3) {
  @apply max-w-[734px];
}

.cta-modal-form__form--wide :deep(.hs_ideal_trip_length),
.cta-modal-form__form--wide :deep(.hs_city),
.cta-modal-form__form--wide :deep(.hs_state) {
  @apply h-20;
}

.cta-modal-form__form--wide :deep(.hs_ideal_trip_length) {
  margin-bottom: var(--spacing-sp-2xl) !important;
  @apply max-scr-576:mb-sp-l!;
}
</style>
