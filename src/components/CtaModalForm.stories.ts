import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CtaModalForm from './CtaModalForm.vue'

// On the site these open Range's live HubSpot trip-enquiry forms. This public
// Storybook leaves the ids empty so no story loads a live form or can send a
// real enquiry; set a portal and form id of your own to try one.
const PORTAL_ID = ''
const TRIP_FORM_ID = ''
const LONG_TRIP_FORM_ID = ''

const meta = {
  title: 'Overlay/CtaModalForm',
  component: CtaModalForm,
  tags: ['autodocs'],
  args: {
    buttonText: 'Start planning',
    title: 'Start planning your dream trip',
    description:
      'Tell us where you would like to go and a travel advisor will design a one-of-a-kind trip around you.',
    portalId: PORTAL_ID,
    formId: TRIP_FORM_ID,
    variant: 'solid',
    headerStyle: 'plain',
    size: 'default',
    loadOn: 'click',
  },
  argTypes: {
    buttonText: { control: 'text', description: 'Trigger button label' },
    title: {
      control: 'text',
      description: 'Dialog heading (rendered as HTML)',
    },
    description: {
      control: 'text',
      description: 'Copy above the form (rendered as HTML); omitted when empty',
    },
    variant: {
      control: 'inline-radio',
      options: ['solid', 'arrow', 'large'],
      description:
        '`solid` black pill, `arrow` white pill with long arrow, `large` CtaButton large',
    },
    headerStyle: {
      control: 'inline-radio',
      options: ['plain', 'display'],
      description: '`plain` bold heading, `display` Fields heading-1 title',
    },
    size: {
      control: 'inline-radio',
      options: ['default', 'wide'],
      description: 'Dialog width: 36rem or 52rem (multi-column forms)',
    },
    loadOn: {
      control: 'inline-radio',
      options: ['click', 'mount'],
      description: 'Load HubSpot on first open (default) or on mount',
    },
    portalId: { control: 'text', description: 'HubSpot portal id' },
    formId: { control: 'text', description: 'HubSpot form GUID' },
    hiddenFields: {
      control: 'object',
      description:
        'HubSpot field name → value, written on form ready; the field is hidden',
    },
    modalId: {
      control: 'text',
      description: 'Overlay DOM id (auto-generated when empty)',
    },
    formTargetId: {
      control: 'text',
      description: 'DOM id HubSpot renders into (defaults to `<modalId>-form`)',
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof CtaModalForm>

export default meta
type Story = StoryObj<typeof meta>

/** The original CTA modal (image CTA, cruise line featured voyages). */
export const Solid: Story = {
  decorators: [
    () => ({ template: '<div style="max-width:308px"><story /></div>' }),
  ],
}

/** The `call-to-action` section's trigger, on its blue panel. */
export const Arrow: Story = {
  args: {
    buttonText: 'Contact an advisor',
    variant: 'arrow',
    headerStyle: 'display',
  },
  decorators: [
    () => ({
      template:
        '<div style="display:flex;flex-direction:column;padding:32px;background:#357894;border-radius:48px"><story /></div>',
    }),
  ],
}

/** The advisor profile's "Connect with me", which tags the lead. */
export const Large: Story = {
  args: {
    buttonText: 'Connect with me',
    title: 'Book your dream trip today',
    description: '',
    variant: 'large',
    size: 'wide',
    hiddenFields: {
      advisor_email: 'advisor@example.com',
      member_account_number: '000000',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="display:flex;flex-direction:column"><story /></div>',
    }),
  ],
}

/** The longer trip-planning form in the 52rem dialog. */
export const Wide: Story = {
  args: {
    formId: LONG_TRIP_FORM_ID,
    size: 'wide',
  },
  decorators: [
    () => ({ template: '<div style="max-width:308px"><story /></div>' }),
  ],
}
