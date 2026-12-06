import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Section from './Section.vue'
import FeaturedOffersShowcase from './FeaturedOffersShowcase.vue'
import { offerFixtures } from './OfferCard.fixtures'

const offers = offerFixtures.map((offer) => ({
  name: offer.name,
  href: offer.href,
  image: offer.image || '',
  imageAlt: offer.imageAlt || '',
  partner: offer.partner,
  teaser: offer.summaryHtml?.replace(/<[^>]*>/g, ''),
}))

const meta = {
  title: 'Features/Homepage/FeaturedOffersShowcase',
  component: FeaturedOffersShowcase,
  // On the site it sits on a accent Section, which paints the band.
  decorators: [
    () => ({
      components: { Section },
      template: '<Section background="accent"><story /></Section>',
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A heading and "Explore all offers" button over one large offer card — image, partner, title, teaser — that autoplays a fade between offers, pausing on hover and focus and starting paused for reduced motion. Built on Splide like the other sliders, with the controls of AwardsCarousel: counter and progress on the left, play/pause and arrows on the right; swipe works on touch. Images cover a fixed frame and every slide shares the tallest offer\'s height, so changing offers never moves the layout. Each card is a single link to its offer.',
      },
    },
  },
  args: {
    offers,
    title: 'The latest offers',
    intro: 'Exceptional journeys and thoughtful extras, selected for you.',
    allOffersHref: '/offers',
  },
  argTypes: {
    offers: {
      control: 'object',
      description:
        'Ordered roster `{ name, href, image, imageAlt, partner?, teaser? }[]`; it autoplays, and the arrows cycle through it',
    },
    title: { control: 'text' },
    intro: { control: 'text' },
    allOffersHref: { control: 'text' },
  },
} satisfies Meta<typeof FeaturedOffersShowcase>

export default meta
type Story = StoryObj<typeof meta>

/** A visual feature designed to sit below Travel Guides. */
export const Default: Story = {}

/** Shows the layout with a single editorially chosen offer. */
export const SingleOffer: Story = { args: { offers: offers.slice(0, 1) } }
