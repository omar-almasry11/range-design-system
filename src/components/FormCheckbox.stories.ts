import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import FormCheckbox from './FormCheckbox.vue'

const meta = {
  title: 'Form Controls/FormCheckbox',
  component: FormCheckbox,
  tags: ['autodocs'],
  render: (args) => ({
    components: { FormCheckbox },
    setup() {
      const checked = ref(args.modelValue ?? false)
      return { args, checked }
    },
    template: '<FormCheckbox v-bind="args" v-model="checked" />',
  }),
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text (or use the default slot)',
    },
    modelValue: {
      control: 'boolean',
      description: 'Checked state; pass an array with `value` for groups',
    },
    value: {
      control: 'text',
      description: 'Value used when bound to an array',
    },
    disabled: { control: 'boolean', description: 'Disables the checkbox' },
  },
  args: {
    label: 'Beach & island escapes',
    modelValue: false,
    disabled: false,
  },
  decorators: [
    () => ({ template: '<div style="padding:32px"><story /></div>' }),
  ],
} satisfies Meta<typeof FormCheckbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = {
  args: { modelValue: true },
}

export const Disabled: Story = {
  args: { disabled: true },
}

/** Several checkboxes sharing one array model, as in a filter list. */
export const Group: Story = {
  render: () => ({
    components: { FormCheckbox },
    setup() {
      const selected = ref<string[]>(['cruise'])
      const options = [
        { value: 'cruise', label: 'Cruise' },
        { value: 'safari', label: 'Safari' },
        { value: 'city', label: 'City break' },
      ]
      return { selected, options }
    },
    template: `
      <div class="flex flex-col gap-sp-s">
        <FormCheckbox
          v-for="option in options"
          :key="option.value"
          v-model="selected"
          :value="option.value"
          :label="option.label"
        />
        <p class="type-caption-1 mt-sp-m">Selected: {{ selected.join(', ') || 'none' }}</p>
      </div>`,
  }),
}

/** Rich label content via the default slot. */
export const RichLabel: Story = {
  render: (args) => ({
    components: { FormCheckbox },
    setup() {
      const checked = ref(false)
      return { args, checked }
    },
    template: `
      <FormCheckbox v-model="checked">
        I agree to the <a href="#" class="underline hover:decoration-1">privacy policy</a>
      </FormCheckbox>`,
  }),
}
