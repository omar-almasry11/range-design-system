import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ListingPageHero from './ListingPageHero.vue'
import Section from './Section.vue'

const meta = {
  title: 'Hero & Opener/ListingPageHero',
  component: ListingPageHero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The top of a listing or directory page (/stories, story themes, advice, hotels, cruise lines, ships): breadcrumbs on desktop over the page\'s h1 and an optional standfirst. Place it in the `heading` slot of `<Section space-top="page">`; the Section clears the fixed header and spaces it from the filters or results below.',
      },
    },
  },
  args: {
    title: 'Food &amp; Drink',
    subtitle:
      'Market tours, long lunches and the tables worth planning a trip around.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Stories', href: '/stories-themes' },
      { label: 'Food & Drink' },
    ],
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The page h1. Rendered as HTML.',
    },
    subtitle: {
      control: 'text',
      description: 'Optional standfirst under the title. Rendered as HTML.',
    },
    breadcrumbs: {
      control: 'object',
      description:
        '`{ label, href? }[]` from the root to this page; the last is the current page. Hidden below 1024px.',
    },
  },
  render: (args) => ({
    components: { ListingPageHero, Section },
    setup: () => ({ args }),
    template: `
      <Section space-top="none">
        <template #heading><ListingPageHero v-bind="args" /></template>
        <div style="height:160px;background:#f7f7f7;display:flex;align-items:center;justify-content:center">Filters and results</div>
      </Section>`,
  }),
} satisfies Meta<typeof ListingPageHero>

export default meta
type Story = StoryObj<typeof meta>

/** Story theme: breadcrumbs, title and standfirst. */
export const Default: Story = {}

/** A directory with no standfirst. */
export const WithoutSubtitle: Story = {
  args: {
    title: 'Hotels',
    subtitle: '',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Hotels', href: '/hotels' },
    ],
  },
}

/** No breadcrumbs: just the heading. */
export const WithoutBreadcrumbs: Story = {
  args: { title: 'Stories', breadcrumbs: [] },
}
