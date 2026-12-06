import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Section from './Section.vue'

const meta = {
  title: 'Layout/Section',
  component: Section,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    width: {
      control: 'inline-radio',
      options: ['content', 'inset', 'article', 'full'],
    },
    background: {
      control: 'inline-radio',
      options: ['none', 'neutral', 'accent', 'dark'],
    },
    spaceTop: { control: 'inline-radio', options: ['default', 'none', 'page'] },
    spaceBottom: { control: 'inline-radio', options: ['default', 'none'] },
  },
  args: {
    title: 'Stories',
    subtitle:
      'Inspiration, insider tips and the latest from the world of travel.',
    ctaText: 'View All Stories',
    ctaHref: '/stories',
    width: 'content',
    background: 'none',
  },
  render: (args) => ({
    components: { Section },
    setup: () => ({ args }),
    template: `
      <Section v-bind="args">
        <div class="grid grid-cols-1 gap-sp-l scr-1024:grid-cols-3">
          <div v-for="n in 3" :key="n" class="aspect-[4/5] bg-neutral-300" />
        </div>
      </Section>`,
  }),
} satisfies Meta<typeof Section>

export default meta
type Story = StoryObj<typeof meta>

/** Heading, content and button: the button sits beside the subtitle on desktop and moves to the end on mobile. */
export const Default: Story = {}

/** Three sections in a row: 160px apart on desktop, 64px on mobile. */
export const Stacked: Story = {
  render: (args) => ({
    components: { Section },
    setup: () => ({ args }),
    template: `
      <div>
        <Section v-for="(bg, i) in ['none', 'accent', 'none']" :key="i" v-bind="args" :background="bg" :title="'Section ' + (i + 1)">
          <div class="h-sp-5xl bg-neutral-300" />
        </Section>
      </div>`,
  }),
}

/** Inset width (1128px), e.g. CTA and newsletter blocks. */
export const Inset: Story = {
  args: { width: 'inset', ctaText: '', title: 'Inset section' },
}

/** Article width (664px), for story text. */
export const Article: Story = {
  args: {
    width: 'article',
    ctaText: '',
    title: 'Article column',
    subtitle: '',
  },
}

/** Dark band: white heading and inverted buttons. */
export const Dark: Story = {
  args: { background: 'dark' },
}

/** No heading: only spacing and width. */
export const ContentOnly: Story = {
  args: { title: '', subtitle: '', ctaText: '' },
}
