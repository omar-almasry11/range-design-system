import type { Meta, StoryObj } from '@storybook/vue3-vite'
import BaseImage from './BaseImage.vue'
import { IMAGE_LOADER, type ImageLoader } from './image'
import { PHOTOS } from './stories/photos'

const meta = {
  title: 'Media/BaseImage',
  component: BaseImage,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The image every component draws with. It reserves its box, loads lazily unless it is the main image, and offers the browser several widths when the host app can resize images. It does not know where images are stored: the host provides a loader (`IMAGE_LOADER` in `image.ts`), and without one, as here, the file is loaded as it is.',
      },
    },
  },
  args: {
    url: `${PHOTOS}/ecuador_images/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    alt: 'Quito seen from the hills above the old town',
    width: 664,
    imageClass: 'block w-full max-w-[664px]',
  },
  argTypes: {
    sizes: { control: 'text' },
    quality: { control: 'text' },
    loader: { control: false },
  },
} satisfies Meta<typeof BaseImage>

export default meta
type Story = StoryObj<typeof meta>

/** A static file: one `src`, no `srcset`. */
export const Default: Story = {}

/** `width` and `height` give the box its ratio before the image arrives. */
export const ReservedBox: Story = {
  args: { height: 402, imageClass: 'block h-auto w-full max-w-[664px]' },
}

// A stand-in for a resizing service: it only writes the width into the
// address, so the markup can be inspected without leaving Storybook.
const demoLoader: ImageLoader = (url, width) => `${url}?w=${width}`

/**
 * With a loader from the host, the same props produce a `srcset` of every
 * width: inspect the `<img>` to see it.
 */
export const WithHostLoader: Story = {
  args: { sizes: '(min-width: 1024px) 664px, 100vw' },
  decorators: [
    () => ({
      provide: { [IMAGE_LOADER as symbol]: demoLoader },
      template: '<story />',
    }),
  ],
}
