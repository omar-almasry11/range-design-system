import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import FormTextField from './FormTextField.vue'

const meta = {
  title: 'Form Controls/FormTextField',
  component: FormTextField,
  tags: ['autodocs'],
  render: (args) => ({
    components: { FormTextField },
    setup() {
      const value = ref(args.modelValue ?? '')
      return { args, value }
    },
    template: '<FormTextField v-bind="args" v-model="value" />',
  }),
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'inverted'],
      description: '`inverted` = white underline and text for dark surfaces',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'tel', 'search', 'url'],
      description: 'Native input type',
    },
    placeholder: { control: 'text', description: 'Placeholder text' },
    label: {
      control: 'text',
      description:
        'Visible label; when empty the placeholder is the accessible name',
    },
    error: {
      control: 'text',
      description:
        'Validation message; turns the underline to the error colour',
    },
    buttonText: {
      control: 'text',
      description:
        'Inline text button at the end of the underline (emits `buttonClick`)',
    },
    disabled: { control: 'boolean', description: 'Disables input and button' },
    modelValue: { control: 'text', description: 'Bound value (`v-model`)' },
  },
  args: {
    placeholder: 'First name',
    variant: 'default',
    type: 'text',
  },
  decorators: [
    () => ({
      template: '<div style="max-width:420px; padding:32px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof FormTextField>

export default meta
type Story = StoryObj<typeof meta>

/** Placeholder-only underline field, as in the contact form. */
export const Default: Story = {}

/** With a visible label above the underline. */
export const WithLabel: Story = {
  args: {
    label: 'Email address',
    placeholder: 'name@example.com',
    type: 'email',
  },
}

/** Validation message under the field. */
export const WithError: Story = {
  args: {
    type: 'email',
    placeholder: 'Email',
    modelValue: 'traveller@',
    error: 'Please enter a valid email address',
  },
}

/** White-on-dark with an inline action, as in the footer sign-up. */
export const InvertedWithButton: Story = {
  args: {
    variant: 'inverted',
    type: 'email',
    placeholder: 'Enter your email',
    buttonText: 'Sign up',
  },
  decorators: [
    () => ({ template: '<div class="bg-primary p-8"><story /></div>' }),
  ],
}
