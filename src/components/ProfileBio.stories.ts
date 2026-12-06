import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ProfileBio from './ProfileBio.vue'
import CtaButton from './CtaButton.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const meta = {
  title: 'Hero & Opener/ProfileBio',
  component: ProfileBio,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['author', 'advisor', 'insider'],
      description:
        '`author` header with socials + About; `advisor` banner + greyscale portrait + actions slot; `insider` story block between rules',
    },
    name: { control: 'text', description: "The person's name (HTML)" },
    image: { control: 'text', description: 'Portrait URL' },
    imageAlt: {
      control: 'text',
      description: 'Portrait alt; defaults to the name',
    },
    eyebrow: {
      control: 'text',
      description:
        'Uppercase line above the name; `insider` defaults to "Our Insider"',
    },
    organization: {
      control: 'text',
      description: 'Agency line. `advisor` only',
    },
    location: { control: 'text', description: 'Location line' },
    description: {
      control: 'text',
      description: 'Bio HTML — inline for `insider`, About block otherwise',
    },
    aboutHeading: {
      control: 'text',
      description: 'Heading of the About block',
    },
    socialLinks: {
      control: 'object',
      description: "`{ platform: 'x' | 'instagram', href }[]`. `author` only",
    },
    bannerImage: { control: 'text', description: 'Banner URL. `advisor` only' },
    bannerAlt: { control: 'text', description: 'Banner alt text' },
    headingLevel: {
      control: 'inline-radio',
      options: ['h1', 'h2', 'h3'],
      description: 'Tag for the name; h1 by default, h2 for `insider`',
    },
  },
  args: {
    variant: 'author',
    name: 'Range Contributor',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    location: 'Quito, Ecuador',
    description:
      '<p>A travel writer covering the Andes and the Pacific coast, with a soft spot for markets, night buses and small coastal towns.</p>',
    socialLinks: [
      { platform: 'x', href: 'https://x.com' },
      { platform: 'instagram', href: 'https://instagram.com' },
    ],
  },
} satisfies Meta<typeof ProfileBio>

export default meta
type Story = StoryObj<typeof meta>

/** /authors/<slug>: portrait, name, location, socials and an About block. */
export const Author: Story = {}

/** Advisor profile: banner, overlapping greyscale portrait and a CTA. */
export const Advisor: Story = {
  args: {
    variant: 'advisor',
    name: 'Sample Advisor',
    organization: 'Sample Travel Agency',
    location: 'Ontario, Canada',
    bannerImage: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    description: '',
    socialLinks: [],
  },
  render: (args) => ({
    components: { ProfileBio, CtaButton },
    setup: () => ({ args }),
    template: `
      <ProfileBio v-bind="args">
        <template #actions><CtaButton>Connect with me</CtaButton></template>
      </ProfileBio>`,
  }),
}

/** A story's "Our Insider" block between horizontal rules. */
export const Insider: Story = {
  args: {
    variant: 'insider',
    name: 'Local Insider',
    socialLinks: [],
    description:
      '<p>Born in Guayaquil, our insider has spent two decades guiding travellers along the coast.</p>',
  },
}
