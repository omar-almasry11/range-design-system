import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FormPageLayout from './FormPageLayout.vue'
import FormPanel from './FormPanel.vue'
import { contactFormMarkup } from './HubspotFormEmbed.fixtures'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Forms/FormPageLayout',
  component: FormPageLayout,
  tags: ['autodocs'],
  render: (args) => ({
    components: { FormPageLayout, FormPanel },
    setup() {
      return { args, contactFormMarkup }
    },
    template: `
      <FormPageLayout v-bind="args">
        <FormPanel variant="panel">
          <div v-html="contactFormMarkup" />
        </FormPanel>
      </FormPageLayout>`,
  }),
  argTypes: {
    layout: {
      control: 'inline-radio',
      options: ['split', 'stacked'],
      description:
        '`split` = intro beside the form from 1024px; `stacked` = intro, form, image',
    },
    title: { control: 'text', description: 'Page title (HTML)' },
    titleTag: {
      control: 'inline-radio',
      options: ['h1', 'h2'],
      description: 'Title element',
    },
    descriptionHtml: {
      control: 'text',
      description: 'Intro copy as HTML (convert Contentful rich text first)',
    },
    image: { control: 'text', description: 'Full-width image under the form' },
    imageAlt: { control: 'text', description: 'Image alt text' },
  },
  args: {
    layout: 'split',
    title: 'Contact us',
    titleTag: 'h1',
    descriptionHtml:
      '<p>Questions about a trip, a destination or an offer? Send us a note and a member of the team will be in touch.</p><p><b>Opening hours</b><br />Monday to Friday, 9am to 5pm.</p>',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Fresh fruit at a market stall',
  },
} satisfies Meta<typeof FormPageLayout>

export default meta
type Story = StoryObj<typeof meta>

/** Intro left, form right from 1024px — Contact Us. */
export const Split: Story = {}

/** Intro, then a half-width form, then the image — the newsletter page. */
export const Stacked: Story = {
  args: {
    layout: 'stacked',
    title: 'Newsletter',
    titleTag: 'h2',
    descriptionHtml:
      '<p>Destination ideas, hotel openings and seasonal offers, once a month.</p>',
  },
}
