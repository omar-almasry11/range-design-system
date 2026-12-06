import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SearchBar from './SearchBar.vue'

const meta = {
  title: 'Form Controls/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  render: (args) => ({
    components: { SearchBar },
    setup() {
      const query = ref(args.modelValue ?? '')
      return { query, args }
    },
    template: `
      <div class="p-8 max-w-lg">
        <SearchBar v-model="query" :placeholder="args.placeholder" />
        <p class="mt-4 font-secondary text-sm text-neutral-500">
          Value: <span class="text-primary">{{ query || '—' }}</span>
        </p>
      </div>
    `,
  }),
  argTypes: {
    placeholder: {
      control: 'text',
      description:
        'Placeholder text shown inside the input and used as aria-label',
    },
    modelValue: {
      control: 'text',
      description: 'Bound search string (v-model)',
    },
  },
  args: {
    modelValue: '',
    placeholder: 'Search hotels…',
  },
} as Meta<typeof SearchBar>

export default meta
type Story = StoryObj<typeof meta>

/** Empty state — default placeholder visible */
export const Default: Story = {
  name: 'Default (empty)',
}

/** Pre-populated value — clear button visible */
export const WithValue: Story = {
  name: 'With value',
  args: {
    modelValue: 'Paris',
  },
}

/** Custom placeholder — adapt to any directory */
export const CustomPlaceholder: Story = {
  name: 'Custom placeholder',
  args: {
    placeholder: 'Search cruise lines…',
  },
}

/** Full width inside a narrow container */
export const Narrow: Story = {
  name: 'Narrow container',
  args: {
    placeholder: 'Search…',
  },
  decorators: [
    () => ({ template: '<div class="max-w-sp-scr-320 p-4"><story /></div>' }),
  ],
}

/** Simulates live filtering — type to see the results list update */
export const LiveFilter: Story = {
  name: 'Live filter demo',
  render: () => ({
    components: { SearchBar },
    setup() {
      const all = [
        'Four Seasons Paris',
        'Hotel de Crillon',
        'The Ritz London',
        "Claridge's",
        'Belmond Hotel Cipriani',
        'Amangiri',
        'One&Only Cape Town',
        'Park Hyatt Tokyo',
      ]
      const query = ref('')
      const results = () =>
        query.value.length < 2
          ? all
          : all.filter((h) =>
              h.toLowerCase().includes(query.value.toLowerCase()),
            )
      return { query, results }
    },
    template: `
      <div class="p-8 max-w-lg flex flex-col gap-sp-ml">
        <SearchBar v-model="query" placeholder="Search hotels…" />
        <ul class="flex flex-col gap-sp-s">
          <li
            v-for="hotel in results()"
            :key="hotel"
            class="font-secondary text-base text-primary border-b border-neutral-200 pb-sp-s"
          >
            {{ hotel }}
          </li>
          <li v-if="results().length === 0" class="font-secondary text-sm text-neutral-500">
            No results for "{{ query }}"
          </li>
        </ul>
      </div>
    `,
  }),
}
