import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const mainStore = defineStore('mainStore', () => {
  const sectionTemplates = ref({})
  const sectionComponents = ref({})
  const hubspotFormSubmitted = ref(false)

  const getSectionTemplates = computed(() => sectionTemplates.value)
  const getHubspotFormSubmitted = computed(() => hubspotFormSubmitted.value)

  const hydratePreline = () => {
    setTimeout(() => window.HSStaticMethods.autoInit(), 100)
  }
  // HUBSPOT FUNCTIONALITY
  function createNewForm(payload) {
    window.hbspt.forms.create({
      region: 'na1',
      portalId: payload.portalId,
      formId: payload.formId,
      target: payload.targetNode,
      onFormReady: () => {
        // HubSpot validates each field on blur and injects its error message
        // inside the field wrapper, which can overlap the next input. Flag the
        // form on the first submit attempt so the components' styles can keep
        // the per-field error state hidden until then (`.submit-attempted`).
        const formEl = document.querySelector(`${payload.targetNode} form`)
        if (formEl) {
          formEl.addEventListener(
            'submit',
            () => formEl.classList.add('submit-attempted'),
            true,
          )
        }

        const emailField: HTMLInputElement = document.querySelector(
          `#email-${payload.formId}`,
        )
        if (emailField) {
          emailField.classList.add('email-field')
          emailField.placeholder = 'Enter your email'
          emailField.autocomplete = 'off'
        }

        // Optional per-form hook, run after the shared setup above. Lets a
        // component layer its own behaviour on one form without duplicating
        // the loader. (This used to be unreachable: the email lookup above
        // returned early when a form had no email field.)
        payload.onFormReady?.(formEl)
      },
      onFormSubmitted: (...args) => {
        setHubspotFormSubmitted(true)
        payload.onFormSubmitted?.(...args)
      },
    })
  }

  // Shared across every setHubspotFormConfig call (one per mounted CTA modal
  // on the page) so the script tag is only ever injected once. Without this,
  // instances that mount before the first script's onload fires all see
  // window.hbspt as still undefined and each inject their own <script>,
  // downloading the same ~75KB file 2-3x on pages with multiple CTAs.
  let hubspotScriptPromise: Promise<void> | null = null

  function loadHubspotScript(): Promise<void> {
    if (window.hbspt) {
      return Promise.resolve()
    }

    if (!hubspotScriptPromise) {
      hubspotScriptPromise = new Promise((resolve) => {
        const script = document.createElement('script')
        script.src = 'https://js.hsforms.net/forms/v2.js'
        script.onload = () => resolve()
        document.body.appendChild(script)
      })
    }

    return hubspotScriptPromise
  }

  const setHubspotFormConfig = (payload) => {
    loadHubspotScript().then(() => createNewForm(payload))
  }
  // END OF HUBSPOT FUNCTIONALITY

  const setSectionComponents = (payload) => {
    sectionComponents.value = payload
  }

  const setSectionTemplates = (payload) => {
    console.log('setSectionTemplates', payload)
    sectionTemplates.value = payload
  }

  const setHubspotFormSubmitted = (payload) => {
    hubspotFormSubmitted.value = payload
  }

  return {
    getSectionTemplates,
    getHubspotFormSubmitted,
    hydratePreline,
    setHubspotFormConfig,
    setHubspotFormSubmitted,
    setSectionComponents,
    setSectionTemplates,
  }
})

export default mainStore
