import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'

const setHubspotFormConfig = vi.fn()

vi.mock('../../internal/stores', () => ({
  useMainStore: () => ({
    setHubspotFormConfig,
    setHubspotFormSubmitted: vi.fn(),
    getHubspotFormSubmitted: false,
  }),
}))

const { default: CtaModalForm } = await import('../CtaModalForm.vue')

const base = {
  buttonText: 'Start planning',
  title: 'Plan your trip',
  description: 'An advisor will be in touch.',
  formId: 'form-guid',
}

describe('CtaModalForm', () => {
  beforeEach(() => setHubspotFormConfig.mockClear())

  it('wires the trigger to its own Preline overlay', () => {
    const wrapper = mount(CtaModalForm, { props: base })
    const trigger = wrapper.get('button[aria-haspopup="dialog"]')
    const overlay = wrapper.get('[role="dialog"]')

    expect(trigger.text()).toContain('Start planning')
    expect(trigger.attributes('aria-controls')).toBe(overlay.attributes('id'))
    expect(trigger.attributes('data-hs-overlay')).toBe(
      `#${overlay.attributes('id')}`,
    )
    expect(wrapper.get('h2').text()).toBe('Plan your trip')
    expect(wrapper.text()).toContain('An advisor will be in touch.')
  })

  it('gives every instance a distinct overlay id', () => {
    const a = mount(CtaModalForm, { props: base })
    const b = mount(CtaModalForm, { props: base })
    expect(a.get('[role="dialog"]').attributes('id')).not.toBe(
      b.get('[role="dialog"]').attributes('id'),
    )
  })

  it('loads the HubSpot form only on the first click by default', async () => {
    const wrapper = mount(CtaModalForm, {
      props: { ...base, modalId: 'trip-modal' },
    })
    expect(setHubspotFormConfig).not.toHaveBeenCalled()

    await wrapper.get('button[aria-haspopup="dialog"]').trigger('click')

    expect(wrapper.emitted('open')).toHaveLength(1)
    expect(setHubspotFormConfig).toHaveBeenCalledTimes(1)
    expect(setHubspotFormConfig.mock.calls[0][0]).toMatchObject({
      portalId: '45008460',
      formId: 'form-guid',
      targetNode: '#trip-modal-form',
    })
  })

  it('loads on mount when asked to', () => {
    mount(CtaModalForm, { props: { ...base, loadOn: 'mount' } })
    expect(setHubspotFormConfig).toHaveBeenCalledTimes(1)
  })

  it('fills and hides hidden fields once HubSpot is ready', async () => {
    const wrapper = mount(CtaModalForm, {
      props: {
        ...base,
        loadOn: 'mount',
        hiddenFields: { advisor_email: 'advisor@example.com' },
      },
    })

    const form = document.createElement('form')
    form.innerHTML =
      '<div class="hs_advisor_email"><input name="advisor_email" type="hidden" /></div>'
    setHubspotFormConfig.mock.calls[0][0].onFormReady(form)

    expect(form.querySelector('input').value).toBe('advisor@example.com')
    expect(form.querySelector('.hs_advisor_email').style.display).toBe('none')
    expect(wrapper.emitted('ready')[0][0]).toBe(form)

    setHubspotFormConfig.mock.calls[0][0].onFormSubmitted('a', 'b')
    expect(wrapper.emitted('submitted')[0]).toEqual(['a', 'b'])
  })

  it('switches the trigger and header treatment by variant', () => {
    const solid = mount(CtaModalForm, { props: base })
    expect(solid.classes()).not.toContain('self-end')
    expect(solid.find('[data-part="arrow"]').exists()).toBe(false)
    expect(solid.get('h2').classes()).toContain('font-medium')

    const arrow = mount(CtaModalForm, {
      props: { ...base, variant: 'arrow', headerStyle: 'display' },
    })
    expect(arrow.classes()).toContain('self-end')
    expect(arrow.find('[data-part="arrow"] svg').exists()).toBe(true)
    expect(arrow.get('h2').classes()).toContain('type-heading-2')
  })

  it('widens the dialog for size="wide"', () => {
    const wrapper = mount(CtaModalForm, { props: { ...base, size: 'wide' } })
    expect(wrapper.get('.hs-overlay-animation-target').classes()).toContain(
      'scr-576:max-w-208',
    )
  })

  it('omits the description paragraph when empty', () => {
    const wrapper = mount(CtaModalForm, { props: { ...base, description: '' } })
    expect(wrapper.find('[data-part="description"]').exists()).toBe(false)
  })
})
