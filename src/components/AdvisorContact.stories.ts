import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AdvisorContact from './AdvisorContact.vue'
import CtaButton from './CtaButton.vue'
import { PHOTOS } from './stories/photos'

const PORTRAIT = `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-ladystanding.jpg`

const meta = {
  title: 'Features/Advisors/AdvisorContact',
  component: AdvisorContact,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '“Get in touch” at the end of an advisor’s profile: a small greyscale portrait over the heading on a cream panel. The contact action goes in the default slot (a CtaModalForm with the advisor form on the site).',
      },
    },
  },
  args: {
    heading: 'Get in touch with Jacqueline',
    image: PORTRAIT,
    imageAlt: 'Jacqueline Walsh',
  },
  render: (args) => ({
    components: { AdvisorContact, CtaButton },
    setup: () => ({ args }),
    template:
      '<AdvisorContact v-bind="args"><CtaButton>Connect with me</CtaButton></AdvisorContact>',
  }),
  decorators: [
    () => ({
      template:
        '<div style="max-width:1128px;padding:32px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AdvisorContact>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutPortrait: Story = { args: { image: '' } }
