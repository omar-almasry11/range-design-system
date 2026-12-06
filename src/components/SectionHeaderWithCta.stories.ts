import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SectionHeaderWithCta from './SectionHeaderWithCta.vue'

const meta = {
  title: 'Layout/SectionHeaderWithCta',
  component: SectionHeaderWithCta,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Heading text. Rendered as HTML.',
    },
    subtitle: {
      control: 'text',
      description: 'Optional dek. Rendered as HTML.',
    },
    ctaText: {
      control: 'text',
      description:
        'CTA label. Needs `ctaHref` too; ignored by `plain` and `compact`.',
    },
    ctaHref: {
      control: 'text',
      description: 'CTA destination.',
    },
    variant: {
      control: 'select',
      options: ['split', 'stacked', 'plain', 'compact', 'aside'],
      description:
        '`split`: left title, dek + CTA row (CTA desktop only; root is `display: contents`). `stacked`: centred on desktop, CTA on mobile only. `plain`: no CTA. `compact`: smaller centred title, no CTA. `aside`: title, dek and CTA stacked on the left, for a side column (CTA desktop only).',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h1', 'h2', 'h3'],
      description: '`h1` on directory/list pages where this is the page title.',
    },
    mobileTitleCenter: {
      control: 'boolean',
      description: '`stacked` only: centre the title on mobile too.',
    },
  },
  args: {
    title: 'Stories',
    subtitle: 'Inspiration for your next journey, from the people who know.',
    ctaText: 'View all Stories',
    ctaHref: '/stories',
    variant: 'split',
    headingLevel: 'h2',
    mobileTitleCenter: false,
  },
  decorators: [
    () => ({
      // `split` lays out in its parent (display: contents), so give it a
      // column like the homepage sections do.
      template:
        '<div style="position:relative; display:flex; flex-direction:column; max-width:1440px; min-height:200px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof SectionHeaderWithCta>

export default meta
type Story = StoryObj<typeof meta>

/** Homepage sections: title left, dek and CTA on one row on desktop. */
export const Split: Story = {}

/** Directory/list page title: `h1`, no CTA. */
export const SplitPageTitle: Story = {
  args: {
    title: 'Hotels',
    headingLevel: 'h1',
    ctaText: '',
    ctaHref: '',
  },
}

/** Centred on desktop; the CTA shows as a full-width button on mobile. */
export const Stacked: Story = {
  args: {
    variant: 'stacked',
    title: 'Themed Journeys',
    mobileTitleCenter: true,
  },
}

/** Title and dek, no CTA. */
export const Plain: Story = {
  args: { variant: 'plain', title: 'Travel Advice' },
}

/** Smaller centred title for slider groups. */
export const Compact: Story = {
  args: { variant: 'compact', title: 'Where to Stay' },
}

/** Title, dek and CTA stacked on the left, for a column beside the content
 *  (e.g. Featured Travel Guides). The CTA is desktop-only. */
export const Aside: Story = {
  args: {
    variant: 'aside',
    title: 'Travel Guides',
    subtitle:
      'Make more of your stay with our guides to the destination and beyond.',
    ctaText: 'Explore all travel guides',
    ctaHref: '/travel-guides',
  },
  decorators: [
    () => ({ template: '<div style="max-width:420px"><story /></div>' }),
  ],
}
