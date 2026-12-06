import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { computed } from 'vue'
import NewsletterSignup from './NewsletterSignup.vue'
import { newsletterFormMarkup } from './HubspotFormEmbed.fixtures'

/*
 * Without a `formId` the default slot stands in for HubSpot's markup, so the
 * stories never load or submit a live form.
 */
const meta = {
  title: 'Forms/NewsletterSignup',
  component: NewsletterSignup,
  tags: ['autodocs'],
  render: (args) => ({
    components: { NewsletterSignup },
    setup() {
      const signupArgs = computed(() => {
        const { mockMarkup, ...rest } = args
        return rest
      })
      return { args, signupArgs }
    },
    template: `
      <NewsletterSignup v-bind="signupArgs">
        <div v-html="args.mockMarkup" />
      </NewsletterSignup>`,
  }),
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['footer', 'inline'],
      description: '`footer` = white on dark; `inline` = primary ink on light',
    },
    title: {
      control: 'text',
      description: 'Lead-in copy (HTML, so it may contain `<br />`)',
    },
    portalId: { control: 'text', description: 'HubSpot portal id' },
    formId: {
      control: 'text',
      description:
        'HubSpot newsletter form GUID; empty renders the default slot',
    },
    lazy: {
      control: 'boolean',
      description:
        'Defer HubSpot until the form nears the viewport (default true)',
    },
    resetLabel: {
      control: 'text',
      description: 'Screen-reader label of the post-submit reset control',
    },
    mockMarkup: {
      control: false,
      description: 'Story-only: static HubSpot-like markup',
      table: { category: 'Story' },
    },
  },
  args: {
    variant: 'footer',
    title: 'Never miss a journey: sign up <br />for travel inspiration',
    mockMarkup: newsletterFormMarkup,
  },
} as Meta<typeof NewsletterSignup>

export default meta
type Story = StoryObj<typeof meta>

/** Heading left, single-line email form right (stacks below 1024px). */
export const Footer: Story = {
  decorators: [
    () => ({
      template: '<div class="bg-primary px-8 pb-24 pt-12"><story /></div>',
    }),
  ],
}

/** Same form for light surfaces. */
export const Inline: Story = {
  args: { variant: 'inline' },
  decorators: [
    () => ({ template: '<div class="px-8 pb-24 pt-12"><story /></div>' }),
  ],
}
