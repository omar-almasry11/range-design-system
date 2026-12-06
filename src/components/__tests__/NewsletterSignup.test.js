import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useMainStore } from '../../internal/stores'
import NewsletterSignup from '../NewsletterSignup.vue'

let store

beforeEach(() => {
  setActivePinia(createPinia())
  store = useMainStore()
  vi.spyOn(store, 'setHubspotFormConfig').mockImplementation(() => {})
})

describe('NewsletterSignup', () => {
  it('renders the title as HTML and the footer variant by default', () => {
    const wrapper = mount(NewsletterSignup, {
      props: { title: 'Never miss out <br />sign up' },
    })

    // Footer: white ink, Heading 3.
    expect(wrapper.classes()).toContain('[--newsletter-ink:#fff]')
    expect(wrapper.get('[data-part="title"]').classes()).toContain(
      'type-heading-3',
    )
    expect(wrapper.find('[data-part="title"] br').exists()).toBe(true)
  })

  it('loads the form immediately when not lazy', () => {
    mount(NewsletterSignup, {
      props: { formId: 'news-1', targetId: 'newsLetterForm', lazy: false },
    })

    expect(store.setHubspotFormConfig.mock.calls[0][0]).toMatchObject({
      formId: 'news-1',
      targetNode: '#newsLetterForm',
    })
  })

  it('waits for the viewport when lazy', () => {
    const observe = vi.fn()
    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn(() => ({ observe, disconnect: vi.fn() })),
    )

    mount(NewsletterSignup, { props: { formId: 'news-1' } })

    expect(observe).toHaveBeenCalledTimes(1)
    expect(store.setHubspotFormConfig).not.toHaveBeenCalled()
    vi.unstubAllGlobals()
  })

  it('shows the placeholder line and reset control after submit', async () => {
    const wrapper = mount(NewsletterSignup, {
      props: { formId: 'news-1', lazy: false },
    })
    expect(wrapper.find('[data-part="reset"]').exists()).toBe(false)

    store.setHubspotFormConfig.mock.calls[0][0].onFormSubmitted()
    await wrapper.vm.$nextTick()

    expect(wrapper.find('[data-part="placeholder"]').exists()).toBe(true)
    expect(wrapper.emitted('submitted')).toHaveLength(1)

    await wrapper.get('[data-part="reset"]').trigger('click')
    expect(wrapper.find('[data-part="placeholder"]').exists()).toBe(false)
    expect(store.setHubspotFormConfig).toHaveBeenCalledTimes(2)
  })
})
