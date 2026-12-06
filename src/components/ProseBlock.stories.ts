import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ProseBlock from './ProseBlock.vue'

const body = `<p>L'AND Vineyards sits among the rolling landscapes of Portugal's Alentejo wine region near Montemor-o-Novo, where vineyards, olive groves and cork forests stretch across the horizon.</p><p>Rooms open onto private patios, and the sky suites retract their ceilings entirely — the Alentejo has some of the darkest skies in Europe.</p><p></p>`

const meta = {
  title: 'Content/ProseBlock',
  component: ProseBlock,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Body copy on story, listicle and offer pages (Contentful `stories-story-main`, `listicles-listicle-main-copy`): an optional heading over rich text, centred on the 664px reading measure from 1024px. The section around it owns the gutters and the space between sections.',
      },
    },
  },
  args: {
    title: 'A Vineyard Under the Stars',
    body,
    variant: 'story',
    measure: 'reading',
    headingLevel: 'h2',
  },
  argTypes: {
    title: { control: 'text', description: 'Heading. Rendered as HTML.' },
    body: {
      control: 'text',
      description: 'Pre-rendered rich text (HTML).',
    },
    variant: {
      control: 'inline-radio',
      options: ['story', 'listicle', 'offer'],
      description:
        '`story`: paragraphs spaced above and below, 64px heading gap. `listicle`: paragraphs spaced below only. `offer`: a 24px heading gap on desktop and no trailing empty paragraph.',
    },
    measure: {
      control: 'inline-radio',
      options: ['reading', 'container'],
      description:
        '`reading` caps the copy at 664px from 1024px; `container` fills the section.',
    },
    headingLevel: { control: 'inline-radio', options: ['h2', 'h3'] },
  },
  decorators: [
    () => ({ template: '<div style="padding:48px 16px"><story /></div>' }),
  ],
} satisfies Meta<typeof ProseBlock>

export default meta
type Story = StoryObj<typeof meta>

/** Story pages. */
export const Story: Story = {}

/** Listicles: paragraphs spaced below only. */
export const Listicle: Story = { args: { variant: 'listicle' } }

/** Offer pages: a tighter heading gap on desktop. */
export const Offer: Story = { args: { variant: 'offer' } }

/** Copy with no heading. */
export const WithoutTitle: Story = { args: { title: '' } }

/** Fills the section, for copy that sits alongside images. */
export const ContainerMeasure: Story = { args: { measure: 'container' } }
