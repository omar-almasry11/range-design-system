/**
 * The sample photographs and artwork the stories show. They live beside this
 * file, in ./photos, and travel with the library; Storybook serves that folder
 * at `ds-photos` (`staticDirs` in .storybook/main.ts).
 *
 * A story builds an address from it: `${PHOTOS}/ecuador_images/cityscape.jpg`.
 * Nothing here is loaded by the site: components receive their images as
 * props, and the site's come from its CMS.
 */
export const PHOTOS = './ds-photos'
