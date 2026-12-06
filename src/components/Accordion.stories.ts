import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { reactive } from 'vue'
import Accordion from './Accordion.vue'
import type { AccordionItemData } from './Accordion.vue'

const recommendationsItems: AccordionItemData[] = [
  {
    title: 'Best Restaurants',
    icon: 'culinary-illustration',
    content: `
      <p><strong>A curated selection of the finest dining experiences.</strong> From intimate bistros tucked down cobblestone lanes to rooftop restaurants with sweeping city views, each venue has been personally vetted by our network of travel advisors.</p>
      <p>Our recommendations span every price point — casual neighbourhood spots perfect for a lazy afternoon, mid-range gems beloved by locals, and destination restaurants worthy of planning your entire trip around.</p>
    `,
  },
  {
    title: 'Best Hotels',
    icon: 'hotels-illustration',
    content: `
      <p><strong>Handpicked luxury accommodations from around the world.</strong> Whether you prefer a grand historic palace, a boutique design hotel, or a secluded eco-retreat, our advisors have stayed in — and stand behind — every property we recommend.</p>
    `,
  },
  {
    title: 'Best Experiences',
    icon: 'experiences-illustration',
    content: `
      <p><strong>Unforgettable experiences tailored to your interests.</strong> Go beyond the typical tourist trail with access to private tours, exclusive cultural events, and once-in-a-lifetime adventures curated by those who know each destination best.</p>
    `,
  },
]

const termsItems: AccordionItemData[] = [
  {
    title: 'Terms & Conditions',
    content: `
      <p>This offer is valid for new bookings only and cannot be combined with any other promotion or discount. All prices are per person based on double occupancy and are subject to availability at the time of booking.</p>
      <p>Flights, travel insurance, and other incidental expenses are not included unless explicitly stated. The operator reserves the right to modify or withdraw this offer at any time without prior notice.</p>
      <p>Cancellation and amendment fees apply as per the operator's standard policy. Full payment is required at the time of booking unless a payment plan has been agreed in writing.</p>
    `,
  },
]

const meta = {
  title: 'Container/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  render: (args) => ({
    components: { Accordion },
    setup() {
      return { args: reactive(args) }
    },
    template: `
      <div class="p-8">
        <Accordion :items="args.items" :variant="args.variant" />
      </div>
    `,
  }),
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'simple'],
      description:
        'default — section icons, first panel open (travel guides / recommendations). simple — no icons, all panels closed (offer terms & conditions).',
    },
    items: {
      control: false,
      description:
        'Accordion panels. Icons are required for the default variant only.',
    },
  },
} as Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

/** Travel guide / hotel / cruise recommendations accordions */
export const Default: Story = {
  name: 'Default (with icons)',
  args: {
    variant: 'default',
    items: recommendationsItems,
  },
}

/** Offer details terms & conditions accordion */
export const Simple: Story = {
  name: 'Simple (terms & conditions)',
  args: {
    variant: 'simple',
    items: termsItems,
  },
}
