import type { Meta, StoryObj } from '@storybook/vue3-vite'
import BrandLogo from './BrandLogo.vue'

const darkBackground = () => ({
  template: '<div class="flex justify-center bg-primary p-12"><story /></div>',
})

const meta = {
  title: 'Content/BrandLogo',
  component: BrandLogo,
  tags: ['autodocs'],
  render: (args) => ({
    components: { BrandLogo },
    setup() {
      return { args }
    },
    template: '<BrandLogo v-bind="args" />',
  }),
  argTypes: {
    mark: {
      control: 'select',
      options: ['range', 'by-ensemble', 'ensemble', 'ensemble-exclusive-seal'],
      description:
        'Which brand mark to draw. Artwork is copied verbatim from the site SVGs.',
    },
    inverted: {
      control: 'boolean',
      description:
        'White fill for dark backgrounds (ignored by the seal, which has fixed colours)',
    },
    label: {
      control: 'text',
      description: "Accessible name. Defaults to the mark's own name.",
    },
    decorative: {
      control: 'boolean',
      description:
        'Hides the mark from assistive tech when nearby text already names it',
    },
  },
  args: {
    mark: 'range',
    inverted: false,
    decorative: false,
  },
} satisfies Meta<typeof BrandLogo>

export default meta
type Story = StoryObj<typeof meta>

/** Range wordmark — primary fill, as in the site header. */
export const Range: Story = {
  name: 'Range',
}

/** Range wordmark in white, as in the footer. */
export const RangeInverted: Story = {
  name: 'Range Inverted',
  args: { inverted: true },
  decorators: [darkBackground],
}

/** "by ensemble" lockup that accompanies the Range wordmark. */
export const ByEnsemble: Story = {
  name: 'By Ensemble',
  args: { mark: 'by-ensemble' },
}

export const ByEnsembleInverted: Story = {
  name: 'By Ensemble Inverted',
  args: { mark: 'by-ensemble', inverted: true },
  decorators: [darkBackground],
}

/** Plain "ensemble" wordmark, used inside the Ensemble Exclusive pill. */
export const Ensemble: Story = {
  name: 'Ensemble Wordmark',
  args: { mark: 'ensemble', inverted: true },
  decorators: [darkBackground],
}

/** Circular Ensemble Exclusive seal used on offer cards. */
export const EnsembleExclusiveSeal: Story = {
  name: 'Ensemble Exclusive Seal',
  args: { mark: 'ensemble-exclusive-seal' },
}

/** Header and footer pairing: Range wordmark next to the "by ensemble" lockup. */
export const FooterLockup: Story = {
  name: 'Footer Lockup',
  render: () => ({
    components: { BrandLogo },
    template: `
      <div class="flex items-center gap-sp-sm bg-primary p-12">
        <BrandLogo inverted />
        <BrandLogo mark="by-ensemble" inverted />
      </div>
    `,
  }),
}
