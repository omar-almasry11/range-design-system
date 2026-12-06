import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SectionHeading from './SectionHeading.vue'

const meta = {
  title: 'Layout/SectionHeading',
  component: SectionHeading,
  tags: ['autodocs'],
  argTypes: {
    titleTag: {
      control: 'inline-radio',
      options: ['h1', 'h2', 'h3', 'h4', 'p'],
    },
    subtitleTag: { control: 'inline-radio', options: ['p', 'div', 'h3'] },
    size: { control: 'inline-radio', options: ['lg', 'md'] },
    align: {
      control: 'inline-radio',
      options: ['start', 'center', 'center-desktop'],
    },
    tone: { control: 'inline-radio', options: ['dark', 'light'] },
  },
  args: {
    title: 'Stories',
    subtitle:
      'Inspiration, insider tips and the latest from the world of travel.',
    titleTag: 'h2',
    size: 'lg',
    align: 'start',
    tone: 'dark',
  },
  decorators: [
    () => ({
      template: '<div class="page-container py-sp-xl"><story /></div>',
    }),
  ],
} satisfies Meta<typeof SectionHeading>

export default meta
type Story = StoryObj<typeof meta>

/** Title and subtitle: the most common section header. */
export const Default: Story = {}

/** With a button beside the subtitle (desktop; on mobile Section repeats it at the end). */
export const WithButton: Story = {
  args: { ctaText: 'View All Stories', ctaHref: '/stories' },
}

/** With an eyebrow above the title. */
export const WithEyebrow: Story = {
  args: { eyebrow: 'Range travel guides', title: 'Planning a trip to London?' },
}

/** Smaller title (Figma Subtitle 2), e.g. "Past Issues". */
export const Medium: Story = {
  args: { title: 'Past Issues', subtitle: '', size: 'md' },
}

/** Centred, with the button under the subtitle. */
export const Centered: Story = {
  args: {
    align: 'center',
    ctaText: 'View All Offers',
    ctaHref: '/offers',
  },
}

/** White text for dark backgrounds. */
export const Light: Story = {
  args: { tone: 'light', ctaText: 'View All', ctaHref: '/' },
  decorators: [() => ({ template: '<div class="bg-primary"><story /></div>' })],
}
