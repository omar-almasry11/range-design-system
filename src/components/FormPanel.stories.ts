import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { computed } from 'vue'
import CtaButton from './CtaButton.vue'
import FormPanel from './FormPanel.vue'
import FormTextField from './FormTextField.vue'
import {
  contactFormMarkup,
  labelledFormMarkup,
  quoteFormMarkup,
} from './HubspotFormEmbed.fixtures'

/*
 * No `formId` is set, so each story shows static HubSpot-shaped markup via
 * the default slot instead of loading (and submitting to) a live form.
 */
const meta = {
  title: 'Forms/FormPanel',
  component: FormPanel,
  tags: ['autodocs'],
  render: (args) => ({
    components: { FormPanel },
    setup() {
      const panelArgs = computed(() => {
        const { mockMarkup, ...rest } = args
        return rest
      })
      return { args, panelArgs }
    },
    template: `
      <FormPanel v-bind="panelArgs">
        <div v-html="args.mockMarkup" />
      </FormPanel>`,
  }),
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['quote', 'panel', 'section'],
      description: 'Frame around the form',
    },
    title: { control: 'text', description: 'Panel heading' },
    subtitle: { control: 'text', description: 'Standfirst (section variant)' },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3'],
      description: 'Heading element',
    },
    skin: {
      control: 'inline-radio',
      options: ['quote', 'contact', 'labelled', 'none'],
      description:
        'Field styling; defaults per variant (quote→quote, panel→contact, section→labelled)',
    },
    portalId: { control: 'text', description: 'HubSpot portal id' },
    formId: {
      control: 'text',
      description: 'HubSpot form GUID; empty renders the default slot',
    },
    lazy: {
      control: 'boolean',
      description: 'Defer HubSpot until near the viewport',
    },
    pageUrlField: {
      control: 'text',
      description: 'Hidden field filled with the page URL (quote form)',
    },
    mockMarkup: {
      control: false,
      description: 'Story-only: static HubSpot-like markup',
      table: { category: 'Story' },
    },
  },
  args: {
    variant: 'quote',
    title: 'Get your Quote',
    mockMarkup: quoteFormMarkup,
  },
} as Meta<typeof FormPanel>

export default meta
type Story = StoryObj<typeof meta>

/** Outlined card with a centred title — hotel and offer pages. */
export const Quote: Story = {
  decorators: [
    () => ({
      template: '<div style="max-width:523px; padding:32px"><story /></div>',
    }),
  ],
}

/** Outlined box holding a labelled HubSpot form — Contact Us. */
export const Panel: Story = {
  args: { variant: 'panel', title: '', mockMarkup: contactFormMarkup },
  decorators: [
    () => ({
      template: '<div style="max-width:640px; padding:32px"><story /></div>',
    }),
  ],
}

/** Full-width band with a centred heading and a submit-failure message. */
export const Section: Story = {
  args: {
    variant: 'section',
    title: 'Ready to enter?',
    subtitle:
      'Tell us about your company and we will guide you through the next steps.',
    mockMarkup: labelledFormMarkup,
  },
  render: (args) => ({
    components: { FormPanel },
    setup() {
      const panelArgs = computed(() => {
        const { mockMarkup, ...rest } = args
        return rest
      })
      return { args, panelArgs }
    },
    template: `
      <FormPanel v-bind="panelArgs">
        <div v-html="args.mockMarkup" />
        <template #after>
          <p role="alert" class="m-0 mt-sp-m font-secondary text-[16px] leading-relaxed text-[#dc2626]">
            We couldn't complete your entry. Please check your details and try again.
          </p>
        </template>
      </FormPanel>`,
  }),
}

/** Your own fields instead of HubSpot (`skin="none"`), with a CtaButton submit. */
export const PanelWithCustomFields: Story = {
  args: {
    variant: 'panel',
    title: 'Please fill out your details',
    skin: 'none',
  },
  render: (args) => ({
    components: { FormPanel, FormTextField, CtaButton },
    setup() {
      const panelArgs = computed(() => {
        const { mockMarkup, ...rest } = args
        return rest
      })
      return { panelArgs }
    },
    template: `
      <FormPanel v-bind="panelArgs">
        <div class="flex w-full flex-col items-center gap-sp-xl">
          <div class="flex w-full gap-sp-ml">
            <FormTextField placeholder="First Name" />
            <FormTextField placeholder="Last Name" />
          </div>
          <FormTextField placeholder="Email" type="email" />
          <FormTextField placeholder="Message" />
          <CtaButton full-width>Submit</CtaButton>
        </div>
      </FormPanel>`,
  }),
  decorators: [
    () => ({
      template: '<div style="max-width:640px; padding:32px"><story /></div>',
    }),
  ],
}
