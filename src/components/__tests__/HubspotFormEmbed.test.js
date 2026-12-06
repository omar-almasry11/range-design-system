import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useMainStore } from '../../internal/stores'
import HubspotFormEmbed from '../HubspotFormEmbed.vue'
import FormPanel from '../FormPanel.vue'

let store

beforeEach(() => {
  setActivePinia(createPinia())
  store = useMainStore()
  vi.spyOn(store, 'setHubspotFormConfig').mockImplementation(() => {})
})

const lastConfig = () => store.setHubspotFormConfig.mock.calls.at(-1)[0]

describe('HubspotFormEmbed', () => {
  it('hands the store its portal, form and target node', () => {
    const wrapper = mount(HubspotFormEmbed, {
      props: { formId: 'form-123', targetId: 'quoteForm' },
    })

    expect(store.setHubspotFormConfig).toHaveBeenCalledTimes(1)
    expect(lastConfig()).toMatchObject({
      portalId: '45008460',
      formId: 'form-123',
      targetNode: '#quoteForm',
    })
    expect(wrapper.get('#quoteForm').exists()).toBe(true)
  })

  it('renders the slot and loads nothing without a formId', () => {
    const wrapper = mount(HubspotFormEmbed, {
      slots: { default: '<p class="preview">Preview</p>' },
    })

    expect(store.setHubspotFormConfig).not.toHaveBeenCalled()
    expect(wrapper.get('.preview').text()).toBe('Preview')
  })

  it('applies the skin class', () => {
    const wrapper = mount(HubspotFormEmbed, { props: { skin: 'labelled' } })
    expect(wrapper.classes()).toContain('hubspot-form-embed--labelled')
  })

  it('fills the page-URL field and emits ready', () => {
    const wrapper = mount(HubspotFormEmbed, {
      props: { formId: 'form-123', pageUrlField: 'b2c_form_submission_url' },
    })
    const form = document.createElement('form')
    form.innerHTML = '<input type="hidden" name="b2c_form_submission_url" />'

    lastConfig().onFormReady(form)

    expect(form.querySelector('input').value).toBe(window.location.href)
    expect(wrapper.emitted('ready')[0]).toEqual([form])
  })

  it('flags submission and re-renders a fresh form on reset', async () => {
    const setSubmitted = vi.spyOn(store, 'setHubspotFormSubmitted')
    const wrapper = mount(HubspotFormEmbed, { props: { formId: 'form-123' } })

    lastConfig().onFormSubmitted('arg')
    await wrapper.vm.$nextTick()
    expect(wrapper.classes()).toContain('is-submitted')
    expect(wrapper.emitted('submitted')[0]).toEqual(['arg'])

    wrapper.vm.reset()
    await wrapper.vm.$nextTick()
    expect(setSubmitted).toHaveBeenCalledWith(false)
    expect(store.setHubspotFormConfig).toHaveBeenCalledTimes(2)
    expect(wrapper.classes()).not.toContain('is-submitted')
  })
})

describe('FormPanel', () => {
  it('renders the quote card with its title and quote skin', () => {
    const wrapper = mount(FormPanel, {
      props: { title: 'Get your Quote', formId: 'form-123' },
    })

    // The quote card's outline.
    expect(wrapper.classes()).toContain('rounded-brd-m')
    expect(wrapper.classes()).toContain('min-h-[500px]')
    expect(wrapper.get('h2').text()).toBe('Get your Quote')
    expect(wrapper.find('.hubspot-form-embed--quote').exists()).toBe(true)
    expect(lastConfig().formId).toBe('form-123')
  })

  it('defaults the skin per variant and lets it be overridden', () => {
    const panel = mount(FormPanel, { props: { variant: 'panel' } })
    expect(panel.find('.hubspot-form-embed--contact').exists()).toBe(true)

    const section = mount(FormPanel, {
      props: { variant: 'section', title: 'Enter now', subtitle: 'Dek' },
    })
    expect(section.find('.hubspot-form-embed--labelled').exists()).toBe(true)
    expect(section.attributes('aria-label')).toBe('Enter now')
    expect(section.get('[data-part="subtitle"]').text()).toBe('Dek')

    const custom = mount(FormPanel, {
      props: { variant: 'panel', skin: 'none' },
    })
    expect(custom.find('.hubspot-form-embed--none').exists()).toBe(true)
  })

  it('renders the after slot beneath the form', () => {
    const wrapper = mount(FormPanel, {
      props: { variant: 'section' },
      slots: { after: '<p role="alert">Try again</p>' },
    })

    expect(wrapper.get('[role="alert"]').text()).toBe('Try again')
  })
})
