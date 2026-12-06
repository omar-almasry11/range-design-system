<template>
  <div
    ref="rootRef"
    class="hubspot-form-embed"
    :class="[SKIN[skin], { 'is-submitted': isSubmitted }]"
  >
    <!-- HubSpot renders into this node. The slot is only a stand-in for when
         no form is configured (Storybook, tests) — never mixed with a live
         form, since HubSpot owns the node's children once it mounts. -->
    <div :id="resolvedTargetId" data-part="target">
      <slot v-if="!formId" />
    </div>
  </div>
</template>

<script lang="ts">
// Module scope: shared by every instance, so generated ids stay unique.
let uid = 0
</script>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useMainStore } from '../internal/stores'

/**
 * How the HubSpot-rendered fields are drawn.
 * - `quote`: placeholder-only fields on a 2px underline, two-column rows,
 *   pill submit (the "Get your Quote" form).
 * - `contact`: HubSpot's own labels, 2px underline inputs and textarea (the
 *   Contact Us / newsletter page panels).
 * - `labelled`: visible labels, 1px underlines, drawn radios and checkboxes,
 *   error tint after a submit attempt (the awards nomination form).
 * - `none`: no skin; the parent styles the form (e.g. NewsletterSignup).
 */
export type HubspotFormSkin = 'quote' | 'contact' | 'labelled' | 'none'

const props = withDefaults(
  defineProps<{
    /** HubSpot portal (account) id. */
    portalId?: string
    /** HubSpot form GUID. When empty nothing is loaded and the slot renders. */
    formId?: string
    /** DOM id for HubSpot's target node. Defaults to a unique generated id. */
    targetId?: string
    skin?: HubspotFormSkin
    /**
     * Defer loading js.hsforms.net until the form is within 400px of the
     * viewport. Use for below-the-fold forms such as the footer.
     */
    lazy?: boolean
    /**
     * Name of a hidden HubSpot field to fill with `window.location.href` once
     * the form is ready (the quote form's `b2c_form_submission_url`).
     */
    pageUrlField?: string
  }>(),
  {
    portalId: '45008460',
    formId: '',
    targetId: undefined,
    skin: 'quote',
    lazy: false,
    pageUrlField: '',
  },
)

// The root has no width of its own: it fills a block parent and takes the
// form's own width inside a centring one (FormPanel `panel`: Contact Us, the
// newsletter page). That is how the forms have always been drawn on the site.
// The skin class anchors that skin's rules in the style block (HubSpot's
// markup); `is-submitted` is there for parents to style the thank-you state.
// quote: fields and submit in Button Text, as the library's form controls.
const SKIN: Record<HubspotFormSkin, string> = {
  quote: 'hubspot-form-embed--quote type-button',
  contact: 'hubspot-form-embed--contact',
  labelled: 'hubspot-form-embed--labelled',
  none: 'hubspot-form-embed--none',
}

const emit = defineEmits<{
  /** HubSpot's form element, after the store's shared setup has run. */
  ready: [formEl: HTMLElement | null]
  submitted: [...args: unknown[]]
}>()

const mainStore = useMainStore()
const rootRef = ref<HTMLElement | null>(null)
const isSubmitted = ref(false)

const fallbackTargetId = `hubspot-form-${++uid}`
const resolvedTargetId = computed(() => props.targetId || fallbackTargetId)

function fillPageUrl(formEl: HTMLElement | null) {
  if (!formEl || !props.pageUrlField) return
  const field = formEl.querySelector<HTMLInputElement>(
    `input[name="${props.pageUrlField}"], input[name$="/${props.pageUrlField}"]`,
  )
  if (!field) return
  field.value = window.location.href
  field.dispatchEvent(new Event('input', { bubbles: true }))
  field.dispatchEvent(new Event('change', { bubbles: true }))
}

function init() {
  if (!props.formId) return
  isSubmitted.value = false
  mainStore.setHubspotFormConfig({
    portalId: props.portalId,
    formId: props.formId,
    targetNode: `#${resolvedTargetId.value}`,
    onFormReady: (formEl: HTMLElement | null) => {
      fillPageUrl(formEl)
      emit('ready', formEl)
    },
    onFormSubmitted: (...args: unknown[]) => {
      isSubmitted.value = true
      emit('submitted', ...args)
    },
  })
}

/** Clears the submitted state and renders a fresh form. */
function reset() {
  mainStore.setHubspotFormSubmitted(false)
  init()
}

defineExpose({ reset, isSubmitted })

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!props.formId) return
  if (!props.lazy || !rootRef.value || !('IntersectionObserver' in window)) {
    init()
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer?.disconnect()
        observer = null
        init()
      }
    },
    { rootMargin: '400px' },
  )
  observer.observe(rootRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<!-- Unscoped on purpose: HubSpot injects its markup after mount, outside
     Vue's scope ids. Every rule is anchored on a skin modifier class. -->
<style>
/* Kept: these rules style the form HTML that HubSpot's script injects (not
   our markup), per skin. The component's own elements use utilities. */
@reference "@css/design-system.css";

/* ══ form-control base (every skin, and the parents that use `none`) ═══════
   What HubSpot's controls start from before a skin draws them: the reset the
   `@tailwindcss/forms` plugin and the site's element rules gave every input,
   select and textarea. The component carries it so a form looks the same
   where neither is loaded.

   Kept as weak as the originals on purpose: in the base layer and at the
   same specificity (the root class sits in `:where()`), so HubSpot's own
   stylesheet and every skin rule below still win, exactly as before. The
   order matters too: the element rules come after the plugin's. */
@layer base {
  :where(.hubspot-form-embed) {
    *,
    ::after,
    ::before,
    ::file-selector-button {
      border-color: var(--color-gray-200, #e5e7eb);
    }

    [type='text'],
    input:where(:not([type])),
    [type='email'],
    [type='url'],
    [type='password'],
    [type='number'],
    [type='date'],
    [type='datetime-local'],
    [type='month'],
    [type='search'],
    [type='tel'],
    [type='time'],
    [type='week'],
    [multiple],
    textarea,
    select {
      appearance: none;
      background-color: #fff;
      border-color: oklch(55.1% 0.027 264.364);
      border-width: 1px;
      border-radius: 0;
      padding: 0.5rem 0.75rem;
      font-size: 1rem;
      line-height: 1.5rem;
      --tw-shadow: 0 0 #0000;

      &:focus {
        outline: 2px solid transparent;
        outline-offset: 2px;
        --tw-ring-inset: var(--tw-empty, /*!*/ /*!*/);
        --tw-ring-offset-width: 0px;
        --tw-ring-offset-color: #fff;
        --tw-ring-color: #2563eb;
        --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0
          var(--tw-ring-offset-width) var(--tw-ring-offset-color);
        --tw-ring-shadow: var(--tw-ring-inset) 0 0 0
          calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);
        box-shadow:
          var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
        border-color: #2563eb;
      }
    }

    input::placeholder,
    textarea::placeholder {
      color: oklch(55.1% 0.027 264.364);
      opacity: 1;
    }

    select {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='oklch(55.1%25 0.027 264.364)' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
      background-position: right 0.5rem center;
      background-repeat: no-repeat;
      background-size: 1.5em 1.5em;
      padding-right: 2.5rem;
      print-color-adjust: exact;
    }

    [multiple],
    [size]:where(select:not([size='1'])) {
      background-image: initial;
      background-position: initial;
      background-repeat: unset;
      background-size: initial;
      padding-right: 0.75rem;
      print-color-adjust: unset;
    }

    [type='checkbox'],
    [type='radio'] {
      appearance: none;
      padding: 0;
      print-color-adjust: exact;
      display: inline-block;
      vertical-align: middle;
      background-origin: border-box;
      user-select: none;
      flex-shrink: 0;
      height: 1rem;
      width: 1rem;
      color: #2563eb;
      background-color: #fff;
      border-color: oklch(55.1% 0.027 264.364);
      border-width: 1px;
      --tw-shadow: 0 0 #0000;
    }

    [type='checkbox'] {
      border-radius: 0;
    }

    [type='radio'] {
      border-radius: 100%;
    }

    [type='checkbox']:focus,
    [type='radio']:focus {
      outline: 2px solid transparent;
      outline-offset: 2px;
      --tw-ring-inset: var(--tw-empty, /*!*/ /*!*/);
      --tw-ring-offset-width: 2px;
      --tw-ring-offset-color: #fff;
      --tw-ring-color: #2563eb;
      --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0
        var(--tw-ring-offset-width) var(--tw-ring-offset-color);
      --tw-ring-shadow: var(--tw-ring-inset) 0 0 0
        calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
      box-shadow:
        var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
    }

    [type='checkbox']:checked,
    [type='radio']:checked {
      border-color: transparent;
      background-color: currentcolor;
      background-size: 100% 100%;
      background-position: center;
      background-repeat: no-repeat;
    }

    [type='checkbox']:checked {
      background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e");
    }

    [type='radio']:checked {
      background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3ccircle cx='8' cy='8' r='3'/%3e%3c/svg%3e");
    }

    @media (forced-colors: active) {
      [type='checkbox']:checked,
      [type='radio']:checked {
        appearance: auto;
      }
    }

    [type='checkbox']:checked:hover,
    [type='checkbox']:checked:focus,
    [type='radio']:checked:hover,
    [type='radio']:checked:focus {
      border-color: transparent;
      background-color: currentcolor;
    }

    [type='file'] {
      background: unset;
      border-color: inherit;
      border-width: 0;
      border-radius: 0;
      padding: 0;
      font-size: unset;
      line-height: inherit;
    }

    [type='file']:focus {
      outline: 1px auto -webkit-focus-ring-color;
    }

    /* The site's element rules (after the plugin's: they win a tie). */
    select,
    input {
      @apply w-full border-none bg-transparent font-secondary leading-tight text-primary focus:outline-hidden;
    }

    input::placeholder {
      @apply pb-sp-sm text-neutral-500;
    }
  }
}

/* Outside the layer and `!important`, as on the site, where these three beat
   HubSpot's own stylesheet. A skin that sets them itself is more specific. */
:where(.hubspot-form-embed) select,
:where(.hubspot-form-embed) input {
  margin: 0 !important;
  padding: 0 !important;
  appearance: none !important;
}

/* Consent copy is 12.8px in every form. */
:where(.hubspot-form-embed)
  .legal-consent-container
  .hs-form-booleancheckbox-display
  p {
  font-size: 0.8rem !important;
}

/* Skin rules are prefixed with the doubled root class so they outrank
   HubSpot's own injected stylesheet, as the sources' #id selectors did. */

/* ══ quote ═══════════════════════════════════════════════════════════════ */
.hubspot-form-embed.hubspot-form-embed--quote form {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: var(--spacing-sp-l);
}

.hubspot-form-embed.hubspot-form-embed--quote fieldset,
.hubspot-form-embed.hubspot-form-embed--quote .hs-dependent-field,
.hubspot-form-embed.hubspot-form-embed--quote .hs-form-field,
.hubspot-form-embed.hubspot-form-embed--quote .input {
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
}

.hubspot-form-embed.hubspot-form-embed--quote .form-columns-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-sp-ml);
  @apply max-scr-768:grid-cols-1;
}

.hubspot-form-embed.hubspot-form-embed--quote .form-columns-2 .hs-form-field {
  float: none !important;
}

.hubspot-form-embed.hubspot-form-embed--quote
  .hs-form-field
  > label:not(.hs-form-booleancheckbox-display),
.hubspot-form-embed.hubspot-form-embed--quote .hs-richtext > p:empty {
  display: none;
}

/* Hidden fields are delivered by HubSpot with an inline display rule. */
.hubspot-form-embed.hubspot-form-embed--quote
  .hs-fieldtype-text:not([style*='display:none']):not(
    [style*='display: none']
  ) {
  display: block !important;
}

.hubspot-form-embed.hubspot-form-embed--quote input[type='text'],
.hubspot-form-embed.hubspot-form-embed--quote input[type='email'],
.hubspot-form-embed.hubspot-form-embed--quote input[type='tel'],
.hubspot-form-embed.hubspot-form-embed--quote select {
  display: block !important;
  width: 100% !important;
  height: 38px;
  padding: 0 0 var(--spacing-sp-sm) !important;
  border: 0 !important;
  border-bottom: 2px solid var(--color-primary) !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  color: var(--color-primary);
  font: inherit;
  line-height: var(--leading-body);
  box-shadow: none !important;
}

.hubspot-form-embed.hubspot-form-embed--quote input::placeholder {
  color: var(--color-neutral-500);
  opacity: 1;
}

.hubspot-form-embed.hubspot-form-embed--quote select {
  padding-right: var(--spacing-sp-ml) !important;
  cursor: pointer;
}

.hubspot-form-embed.hubspot-form-embed--quote input:focus,
.hubspot-form-embed.hubspot-form-embed--quote select:focus {
  outline: none !important;
  box-shadow: none !important;
}

.hubspot-form-embed.hubspot-form-embed--quote .legal-consent-container,
.hubspot-form-embed.hubspot-form-embed--quote .hs-form-booleancheckbox,
.hubspot-form-embed.hubspot-form-embed--quote .hs-form-booleancheckbox-display {
  margin: 0 !important;
}

.hubspot-form-embed.hubspot-form-embed--quote .legal-consent-container p {
  margin: 0 !important;
}

.hubspot-form-embed.hubspot-form-embed--quote .hs-form-booleancheckbox-display {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sp-s);
  @apply type-subtitle-4;
}

.hubspot-form-embed.hubspot-form-embed--quote
  .hs-form-booleancheckbox-display
  input[type='checkbox'] {
  width: 16px;
  height: 16px;
  min-width: 16px;
  margin: 1px 0 0 !important;
  border: 1.5px solid var(--color-primary);
  border-radius: var(--radius-brd-xs);
  accent-color: var(--color-primary);
}

.hubspot-form-embed.hubspot-form-embed--quote
  .hs-form-booleancheckbox-display
  > span {
  margin: 0 !important;
}

.hubspot-form-embed.hubspot-form-embed--quote
  .hs-form-booleancheckbox-display
  p {
  margin: 0;
}

/* mainStore adds .submit-attempted on the first submit. */
.hubspot-form-embed.hubspot-form-embed--quote .hs-error-msgs {
  display: none;
  margin: var(--spacing-sp-2xs) 0 0;
  padding: 0;
  color: var(--color-primary);
  list-style: none;
  @apply type-subtitle-4;
}

.hubspot-form-embed.hubspot-form-embed--quote
  form.submit-attempted
  .hs-error-msgs {
  display: block;
}

.hubspot-form-embed.hubspot-form-embed--quote .hs_submit,
.hubspot-form-embed.hubspot-form-embed--quote .hs-submit,
.hubspot-form-embed.hubspot-form-embed--quote .hs_submit .actions,
.hubspot-form-embed.hubspot-form-embed--quote .hs-submit .actions {
  width: 100%;
  margin: 0;
  padding: 0;
}

.hubspot-form-embed.hubspot-form-embed--quote .hs_submit input[type='submit'],
.hubspot-form-embed.hubspot-form-embed--quote .hs-submit input[type='submit'] {
  display: flex;
  width: 100%;
  min-height: 34px;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-sp-s) var(--spacing-sp-ml);
  border: 1px solid var(--color-primary) !important;
  border-radius: var(--radius-brd-round);
  background: var(--color-primary) !important;
  color: white !important;
  @apply type-button;
  text-transform: none;
  text-shadow: none !important;
  box-shadow: none !important;
  cursor: pointer;
  transition:
    background-color var(--transition-duration-moderate),
    color var(--transition-duration-moderate);
}

.hubspot-form-embed.hubspot-form-embed--quote
  .hs_submit
  input[type='submit']:hover,
.hubspot-form-embed.hubspot-form-embed--quote
  .hs-submit
  input[type='submit']:hover {
  background: white !important;
  color: var(--color-primary) !important;
}

/* ══ contact ═════════════════════════════════════════════════════════════ */
.hubspot-form-embed.hubspot-form-embed--contact .hs-fieldtype-text {
  display: block !important;
  height: 2rem;
  margin-bottom: var(--spacing-sp-ml);
}

/* !important on the widths: HubSpot's own
   `.hs-form fieldset.form-columns-1 .hs-input:not(…):not(…)` (95%) outranks a
   doubled class; the source's #contactUsForm id rule beat it. */
.hubspot-form-embed.hubspot-form-embed--contact .hs-fieldtype-text input {
  display: block !important;
  width: 100% !important;
  border-bottom: 2px solid var(--color-primary);
}

.hubspot-form-embed.hubspot-form-embed--contact .hs-input,
.hubspot-form-embed.hubspot-form-embed--contact .hs_email {
  margin-top: var(--spacing-sp-m);
  padding-bottom: var(--spacing-sp-s) !important;
}

.hubspot-form-embed.hubspot-form-embed--contact textarea,
.hubspot-form-embed.hubspot-form-embed--contact textarea.hs-input {
  display: block !important;
  width: 100% !important;
  margin-top: 0 !important;
  /* 0, not the source's #message-<id> 1.5rem: its `#contactUsForm textarea`
     rule was more specific and won. */
  margin-bottom: 0;
  padding: 0;
  border-top: none !important;
  border-right: none !important;
  border-bottom: 2px solid var(--color-primary);
  border-left: none !important;
}

.hubspot-form-embed.hubspot-form-embed--contact textarea::placeholder {
  color: var(--color-neutral-500);
}

.hubspot-form-embed.hubspot-form-embed--contact .hs-fieldtype-textarea {
  margin-top: var(--spacing-sp-m);
}

.hubspot-form-embed.hubspot-form-embed--contact .hs-error-msgs {
  line-height: 1.2;
}

.hubspot-form-embed.hubspot-form-embed--contact .hs-error-msgs .hs-error-msg,
.hubspot-form-embed.hubspot-form-embed--contact .hs-error-msgs label {
  @apply type-subtitle-4;
}

.hubspot-form-embed.hubspot-form-embed--contact .grecaptcha-logo,
.hubspot-form-embed.hubspot-form-embed--contact .hs_submit {
  margin-top: var(--spacing-sp-m);
}

.hubspot-form-embed.hubspot-form-embed--contact fieldset {
  max-width: 100%;
}

/* ══ labelled ════════════════════════════════════════════════════════════ */
.hubspot-form-embed.hubspot-form-embed--labelled .hs-form {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: var(--spacing-sp-s);
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs-form-field {
  margin-bottom: 0;
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs-form-field label {
  display: block;
  margin-bottom: var(--spacing-sp-s);
  color: var(--color-neutral-600);
  @apply type-button;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-field
  label
  .hs-form-required {
  color: var(--color-error);
}

/* Per-field errors stay hidden until the first submit attempt, then show. */
.hubspot-form-embed.hubspot-form-embed--labelled .hs-form-field .hs-error-msgs {
  display: none;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form.submit-attempted
  .hs-form-field
  .hs-error-msgs {
  display: block;
}

/* Lists flagged `.is-required-only` are hidden visually but still announced
   (the field tint below carries the visual cue). */
.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form.submit-attempted
  .hs-form-field
  .hs-error-msgs.is-required-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form.submit-attempted
  .hs-form-field:has(.hs-error-msgs li)
  .hs-input:not([type='radio']):not([type='checkbox']) {
  width: calc(100% + 2 * var(--spacing-sp-s));
  margin: 0 calc(-1 * var(--spacing-sp-s));
  padding: 0 var(--spacing-sp-s);
  border-bottom-color: var(--color-error);
  border-radius: 2px 2px 0 0;
  background-color: color-mix(in srgb, var(--color-error) 8%, #fff);
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form.submit-attempted
  .hs-form-field:has(.hs-error-msgs li)
  select.hs-input {
  background-position: right var(--spacing-sp-sm) center;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form.submit-attempted
  .hs-form-field:has(.hs-error-msgs li)
  .inputs-list {
  border-radius: 2px;
  background-color: color-mix(in srgb, var(--color-error) 8%, #fff);
  box-shadow: 0 0 0 var(--spacing-sp-s)
    color-mix(in srgb, var(--color-error) 8%, #fff);
}

.hubspot-form-embed.hubspot-form-embed--labelled .input {
  margin-top: var(--spacing-sp-m);
  margin-bottom: var(--spacing-sp-ml);
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs-input {
  display: block;
  width: 100%;
  height: 2rem;
  padding: 0;
  border: none;
  border-bottom: 1px solid var(--color-primary);
  background: transparent;
  color: var(--color-primary);
  @apply type-button;
  box-shadow: 0 1px 0 0 transparent;
  transition: box-shadow var(--transition-duration-base) ease;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-input:not([type='radio']):not([type='checkbox']):focus,
.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-input:not([type='radio']):not([type='checkbox']):focus-visible {
  outline: none;
  --tw-ring-shadow: 0 0 #0000;
  --tw-ring-offset-shadow: 0 0 #0000;
  box-shadow: 0 1px 0 0 var(--color-neutral-600);
}

.hubspot-form-embed.hubspot-form-embed--labelled select.hs-input {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6' fill='none'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23020617' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-position: right var(--spacing-sp-2xs) center;
  background-repeat: no-repeat;
  cursor: pointer;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  select.hs-input.is-placeholder {
  color: var(--color-neutral-500);
}

.hubspot-form-embed.hubspot-form-embed--labelled .form-columns-2 {
  display: flex;
  gap: var(--spacing-sp-l);
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .form-columns-2
  .hs-form-field {
  min-width: 0;
  flex: 1 0 0;
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs-fieldtype-booleancheckbox,
.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-fieldtype-booleancheckbox
  .input,
.hubspot-form-embed.hubspot-form-embed--labelled .hs-form-booleancheckbox {
  min-width: 0;
  max-width: 100%;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-fieldtype-booleancheckbox
  .input {
  margin-top: var(--spacing-sp-s);
  margin-bottom: 0;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-fieldtype-booleancheckbox
  ul,
.hubspot-form-embed.hubspot-form-embed--labelled .inputs-list {
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-booleancheckbox-display {
  display: flex;
  max-width: 100%;
  align-items: flex-start;
  gap: var(--spacing-sp-sm);
  white-space: normal;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-booleancheckbox-display
  > span {
  display: block;
  min-width: 0;
  flex: 1 1 auto;
  margin-left: 0;
  overflow-wrap: break-word;
  white-space: normal;
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs-form-booleancheckbox span {
  color: var(--color-primary);
  @apply type-subtitle-4;
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs-form-booleancheckbox a {
  color: var(--color-primary);
  text-decoration: underline;
}

.hubspot-form-embed.hubspot-form-embed--labelled .inputs-list label {
  display: flex;
  align-items: center;
  gap: var(--spacing-sp-s);
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  label.hs-form-booleancheckbox-display {
  align-items: flex-start;
  margin-top: var(--spacing-sp-m);
}

/* HubSpot's `appearance: none` kills the native indicator; draw it by hand. */
.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-booleancheckbox
  input[type='checkbox'],
.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='checkbox'],
.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='radio'] {
  appearance: none !important;
  -webkit-appearance: none !important;
  display: inline-block !important;
  position: relative;
  float: none !important;
  width: 18px !important;
  height: 18px !important;
  flex-shrink: 0;
  margin: 0 !important;
  border: 1.5px solid var(--color-primary) !important;
  background: #fff !important;
  vertical-align: middle;
  cursor: pointer;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='radio'] {
  border-radius: var(--radius-brd-round) !important;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-booleancheckbox
  input[type='checkbox'],
.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='checkbox'] {
  border-radius: var(--radius-brd-xs) !important;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='radio']:focus-visible,
.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='checkbox']:focus-visible,
.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-booleancheckbox
  input[type='checkbox']:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px #fff,
    0 0 0 4px var(--color-neutral-600);
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='radio']:checked::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 8px;
  border-radius: 100%;
  background: var(--color-primary);
  transform: translate(-50%, -50%);
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-booleancheckbox
  input[type='checkbox']:checked,
.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='checkbox']:checked {
  background: var(--color-primary) !important;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-form-booleancheckbox
  input[type='checkbox']:checked::after,
.hubspot-form-embed.hubspot-form-embed--labelled
  .inputs-list
  input[type='checkbox']:checked::after {
  content: '';
  position: absolute;
  top: 1px;
  left: 5px;
  width: 5px;
  height: 9px;
  border: solid #fff;
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs_submit,
.hubspot-form-embed.hubspot-form-embed--labelled .hs-submit {
  width: 100%;
  margin-top: var(--spacing-sp-m);
}

.hubspot-form-embed.hubspot-form-embed--labelled .hs_submit .actions,
.hubspot-form-embed.hubspot-form-embed--labelled .hs-submit .actions {
  width: 100%;
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs_submit
  input[type='submit'],
.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-submit
  input[type='submit'] {
  display: flex;
  width: 100%;
  min-height: 40px;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-sp-s) var(--spacing-sp-ml);
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-brd-round);
  background-color: var(--color-primary);
  background-image: none !important;
  color: #fff;
  /* Button Text at 18px, as before (the size alone: `text-lg` can bring a
     line height with it). */
  @apply type-button text-[1.125rem];
  white-space: nowrap;
  text-shadow: none !important;
  box-shadow: none !important;
  cursor: pointer;
  transition:
    background-color var(--transition-duration-moderate),
    color var(--transition-duration-moderate);
}

.hubspot-form-embed.hubspot-form-embed--labelled
  .hs_submit
  input[type='submit']:hover,
.hubspot-form-embed.hubspot-form-embed--labelled
  .hs-submit
  input[type='submit']:hover {
  border: 1px solid var(--color-primary) !important;
  background-color: #fff !important;
  background-image: none !important;
  color: var(--color-primary) !important;
  box-shadow: none !important;
}

.hubspot-form-embed.hubspot-form-embed--labelled fieldset {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.hubspot-form-embed.hubspot-form-embed--labelled p {
  margin-top: var(--spacing-sp-s);
  @apply type-subtitle-4;
}

/* The form-level rollup ("Please complete all required fields."). */
.hubspot-form-embed.hubspot-form-embed--labelled .hs-error-msgs {
  margin: var(--spacing-sp-2xs) 0 0;
  padding: 0;
  color: var(--color-error);
  list-style: none;
  @apply type-button;
}
</style>
