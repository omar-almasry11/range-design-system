import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import FormSelect from './FormSelect.vue'

const destinations = [
  { value: 'ecuador', label: 'Ecuador' },
  { value: 'japan', label: 'Japan' },
  { value: 'portugal', label: 'Portugal' },
  { value: 'kenya', label: 'Kenya' },
]

const meta = {
  title: 'Form Controls/FormSelect',
  component: FormSelect,
  tags: ['autodocs'],
  render: (args) => ({
    components: { FormSelect },
    setup() {
      const value = ref(args.modelValue ?? '')
      return { args, value }
    },
    template: '<FormSelect v-bind="args" v-model="value" />',
  }),
  argTypes: {
    options: {
      control: 'object',
      description: '`{ value, label, disabled? }[]`',
    },
    placeholder: {
      control: 'text',
      description: 'Empty-valued first option shown until a choice is made',
    },
    label: { control: 'text', description: 'Visible label above the select' },
    error: { control: 'text', description: 'Validation message' },
    variant: {
      control: 'inline-radio',
      options: ['default', 'inverted'],
      description: '`inverted` = white underline/text for dark surfaces',
    },
    disabled: { control: 'boolean', description: 'Disables the select' },
  },
  args: {
    options: destinations,
    placeholder: 'Select a destination',
    variant: 'default',
  },
  decorators: [
    () => ({
      template: '<div style="max-width:420px; padding:32px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof FormSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithLabel: Story = {
  args: { label: 'Destination' },
}

export const WithError: Story = {
  args: { label: 'Destination', error: 'Please choose a destination' },
}

export const Inverted: Story = {
  args: { variant: 'inverted' },
  decorators: [
    () => ({ template: '<div class="bg-primary p-8"><story /></div>' }),
  ],
}
