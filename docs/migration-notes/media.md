# Migration notes: video and image media

This family covers embedded video players, the titled video block, side-by-side image/video pairs and the width/crop wrappers around single editorial images. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file has been modified. Styling reproduces what the site already uses.

Tests:

```sh
npm test -- run src/components/__tests__/VideoEmbed.test.js
npm test -- run src/components/__tests__/VideoBlock.test.js
npm test -- run src/components/__tests__/MediaPair.test.js
npm test -- run src/components/__tests__/EditorialFigure.test.js
```

Shared decisions for this family:

- **Single captioned images** were already covered by `design-system/FigureBlock.vue`, so nothing re-implements a figure. `EditorialFigure` and `MediaPair` compose `FigureBlock`.
- **Section chrome** (`section-structure` margins and padding, `body-container`, and per-section `mb-*` overrides) stays in the site adapters, following the `FigureBlock` and `OffersOfferDetailImage` precedent. The DS components own the measure (max-width and gutters) and their inner layout.
- **Captions and credits.** The video components render them as HTML (`v-html`), matching `DisplayVideo`. Image captions go through `FigureBlock`, which renders them as text, whereas `DisplayPicture` used `v-html`. Contentful captions that contain markup (`<i>`, entities) will show it as literal text. `OffersOfferDetailImage` already accepted this when it moved to `FigureBlock`.

## VideoEmbed

### Files

- `design-system/VideoEmbed.vue`
- `design-system/VideoEmbed.stories.ts`
- `design-system/__tests__/VideoEmbed.test.js`

### Replaces

- `Common/DisplayVideo.vue`
- `RangeBestAwards/awards-video-player.vue`
- The inline iframe in `Story/Sections/StoriesStoryDetailVideoBlock.vue`

### Props / variants

- `url`: YouTube watch/shorts/youtu.be/embed, or Vimeo page/player URL.
- `title`: the iframe accessible name and the facade button label.
- `caption`, `credits` (HTML), `poster` (facade only).
- `variant: 'framed' | 'responsive' | 'facade'`, default `framed`:
  - `framed`: the `DisplayVideo` player. `w-full h-full min-h-[600px]`, 1px solid black border, `frameborder=0`, same `allow` / `referrerpolicy` / `allowfullscreen`.
  - `responsive`: the story video block player. YouTube gets `height="600"`. Vimeo gets no height and the min-height ladder (260 / 320@440 / 420@640 / 520@780 / 600@980 / 700@1100px), carried over verbatim.
  - `facade`: the awards player. A `h-[169px] scr-768:h-[664px]` black stage with a poster (`i.ytimg.com/vi/<id>/maxresdefault.jpg` by default) and a round white play button. The iframe mounts on click with `autoplay=1`.
- Emits `play` when the facade is clicked.
- Exports `VideoEmbedVariant`.

### Mapping from the old components

| Old usage                                     | New usage                                      |
| --------------------------------------------- | ---------------------------------------------- |
| `DisplayVideo` `url` / `title` / `hint`       | `url` / `caption` / `credits` (see note below) |
| `awards-video-player` `url`, `title`          | `url`, `title`, `variant="facade"`             |
| Story video block `videoFileSrc \|\| youtube` | `url`, `variant="responsive"`                  |

`DisplayVideo`'s `title` was the visible caption, not the iframe title. The iframe name now comes from the `title` prop.

### Differences from the current site

- **URL handling.** Share links are converted to embed URLs for every variant (previously only in awards). Embed and player URLs pass through untouched, query string included. The awards player stripped the query from YouTube embed URLs; this one keeps it.
- **Default iframe title.** `'Travel Agency Video Template (Editable)'` (placeholder drift in `DisplayVideo` and the story block) became `'Embedded video'`.
- **Facade label.** The facade's aria-label falls back to `'Play video'` when there is no title (awards produced `"Play video: "`).
- **Empty URL.** The "No video to load" notice is gone; the component renders nothing instead. This is the guard the offers and hotel sections already added around `DisplayVideo`.
- **Scoped CSS.** `DisplayVideo`'s `<style scope>` typo meant its `.video-iframe` and `.image-container-75` rules leaked globally. The 1300px cap on `.image-container-75` now lives in the wrappers (`VideoBlock` and `MediaPair`), and the player CSS is scoped and utility-based.
- **Caption markup** moved from sibling divs to a `<figure>` / `<figcaption>`, with the same classes (`subtitle-text-4 text-primary`, `caption-text-1 text-neutral-500`) and `gap-sp-s`.

### Caveats

- `framed` keeps the 600px minimum height on mobile, as the source did.
- The Vimeo ladder uses the story block's raw px breakpoints, not the `scr-*` tokens.
- Facade posters for non-YouTube hosts need `poster`.

## VideoBlock

### Files

- `design-system/VideoBlock.vue`
- `design-system/VideoBlock.stories.ts`
- `design-system/__tests__/VideoBlock.test.js`

### Replaces

- `Story/Sections/StoriesStoryDetailVideoBlock.vue`
- `OffersPage/Sections/OffersOfferDetailVideoBlock.vue`
- `HotelDetails/Sections/HotelDetailsSuplementaryVideoSection.vue`

### Props / variants

- `url`, `title` (HTML, `h3`), `description` (HTML string), `caption`, `credits`, `videoTitle` (iframe name; defaults to `title` with tags stripped).
- `variant: 'story' | 'inset'`, default `story`:
  - `story`: inner `max-w-sp-scr-1440 scr-1024:max-w-[75%] gap-sp-ml`. Title `text-primary font-semibold leading-[140%]`, left-aligned. `VideoEmbed variant="responsive"`. Description `text-primary font-light leading-[140%]`.
  - `inset`: inner `max-w-sp-scr-1440 items-center gap-sp-ml`. Title `heading-text-2 text-center`. Player wrapper `scr-1024:px-[107px]` with `VideoEmbed variant="framed"`. Description `body-text-3`.
- Renders nothing when `url`, `title` and `description` are all empty.
- Exports `VideoBlockVariant`.

### Mapping from the old components

| Source | `title`               | `url`                                                             | `description`                                                      | Other                                                                             |
| ------ | --------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Story  | `componentData.title` | `videoFileSrc \|\| youtube`                                       | `documentToHtmlString(componentData.description)` (in the adapter) | `variant="story"`                                                                 |
| Offers | `componentData.title` | `componentData.imageUrl2` (the video URL is stored in this field) | `documentToHtmlString(description)`                                | `variant="inset"`                                                                 |
| Hotel  | none                  | `content.videoGallery[0].url`                                     | none                                                               | `caption` / `credits` ← `videoGallery[0].caption` / `.credits`; `variant="inset"` |

### Differences from the current site

- **Story spacing.** In the story block the video and description had no gap between them, while offers used `gap-sp-ml`. Both use `gap-sp-ml` now; the story spacing looked accidental.
- **Empty elements.** The offers block always rendered an empty `<p class="body-text-3">` and an empty `<h3>`. Both are conditional now.
- **Description wrapper** is a `<div>`, not a `<p>`: `documentToHtmlString` emits its own `<p>` tags, so the sources produced invalid nested paragraphs.
- **Hotel minimum height preserved.** Hotel's scoped `.video-iframe { min-height: unset !important }` never reached `DisplayVideo`'s iframe (scoped CSS only matches the child's root), so the hotel player has always had the 600px minimum. That is preserved.
- Hotel's `image-container-75` row and `gap-sp-2xl` / `gap-sp-xl` wrappers held a single child, so they had no visual effect and are collapsed into the `inset` layout.
- **No global leaks.** The story and offers `<style>` blocks were unscoped and leaked `.ensemble-exclusive-book-label` and the `*-desc` classes globally. Everything here is scoped utilities.

### Caveats

- The site adapter still owns `section-structure` / `body-container`, the offers `.offers-video-block.body-container { padding: 0 32px }` load-order fix, and hotel's `mb-[64px]`. When those adapters are migrated, check that the offers 32px override still wins.

## MediaPair

### Files

- `design-system/MediaPair.vue`
- `design-system/MediaPair.stories.ts`
- `design-system/__tests__/MediaPair.test.js`

### Replaces

- `Story/components/StoryImages.vue`, and through it `Story/Sections/StoriesStoryTwoVerticalsImages.vue`. StoryImages is also used inline by `Story/StoryTitleTemplate.vue` and `Listicles/ListiclesTemplate.vue`.

### Props / variants

- `items: MediaPairItem[]`, where `MediaPairItem = { type?: 'image' | 'video', url, alt?, caption?, credits? }`. Images render through `FigureBlock` and videos through `VideoEmbed` (`framed`). Items without a `url` are dropped.
- `title`: optional `h2` `subtitle-text-1`, HTML.
- Layout: outer `flex-col items-center gap-sp-2xl`; inner `max-w-sp-scr-1440 flex-col gap-sp-xl`; row `flex-col gap-sp-l`, and from 1024px `flex-row gap-sp-sm w-3/4 max-w-[1300px] mx-auto`.

### Mapping from the old components

`title` ← `componentData.title`. `items` depends on `videoPlacement`:

| `videoPlacement`        | `items`                                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| missing or `'no-video'` | `[{ url: imageUrl, alt: imageAlt, caption: imageCaption, credits: imageCredits }, { url: imageUrl2, alt: imageAlt2, caption: imageCaption2, credits: imageCredits2 }]` |
| `'video-on-left'`       | `[{ type: 'video', url: videoFileSrc, caption: imageCaption, credits: imageCredits }, { url: imageUrl2, …2 }]`                                                         |
| `'video-on-right'`      | `[{ url: imageUrl, …1 }, { type: 'video', url: videoFileSrc, caption: imageCaption2, credits: imageCredits2 }]`                                                        |

StoryImages reads its data through `inject('data')`. The hard-coded lorem-ipsum `:sectionData` that StoriesStoryTwoVerticalsImages passes is ignored at runtime (StoryImages declares no props). `MediaPair` takes plain props.

### Differences from the current site

- **Empty slots (bug fix).** StoryImages guarded the second image with `imageUrl`, not `imageUrl2`. An empty second slot rendered DisplayPicture's "No picture to load" notice, and a missing first image hid both. `MediaPair` drops empty items instead.
- **Even split.** Items are now `flex-1 min-w-0`, so they split the row evenly. Before, each DisplayPicture root carried `margin:auto; max-width:1300px` from the leaked `.image-container-75`, which left the split to the images' intrinsic widths.
- Image captions are text, not HTML (see Shared decisions).

### Caveats

- `FigureBlock`'s fixed `sizes` (`(min-width:1024px) 80vw`) over-fetches roughly 2x for a half-width slot. Fixing that needs `sizes` / `width` props on `FigureBlock`, which was out of scope for this consolidation.

## EditorialFigure

### Files

- `design-system/EditorialFigure.vue`
- `design-system/EditorialFigure.stories.ts`
- `design-system/__tests__/EditorialFigure.test.js`

### Replaces

The measure and crop wrappers duplicated in the following, plus their use of `Common/DisplayPicture.vue` (the figure itself is `FigureBlock`):

- `Story/Sections/StoriesStoryFullWidthImage.vue` (both its story and `isOfferPage` branches)
- `Story/Sections/StoriesStoryFullWidthSquareImage.vue`
- `Story/Sections/StoriesStoryTextAlignedImage.vue`
- `Listicles/components/listiclesListicleFullWidthImage.vue`
- `OffersPage/Sections/OffersOfferDetailImage.vue`

### Props / variants

- `image`, `alt`, `caption`, `credits`, `priority`: passed straight to `FigureBlock`.
- `variant: 'wide' | 'narrow' | 'square' | 'inset'`, default `wide`. Base: `w-full max-w-sp-scr-1440`, centred. From 1024px:
  - `wide`: `max-width: min(75%, 1300px)`
  - `narrow`: `max-width: 664px`
  - `square`: 664px and the image cropped 1:1 with `object-fit: cover` (the crop applies at every width, as in the source)
  - `inset`: 107px left and right gutters

### Mapping from the old components

| Source                                   | `variant` |
| ---------------------------------------- | --------- |
| StoriesStoryFullWidthImage (stories)     | `wide`    |
| StoriesStoryFullWidthImage (`/offers/*`) | `inset`   |
| OffersOfferDetailImage                   | `inset`   |
| StoriesStoryFullWidthSquareImage         | `square`  |
| StoriesStoryTextAlignedImage             | `narrow`  |
| listiclesListicleFullWidthImage          | `wide`    |

Field mapping for all of them: `componentData.imageUrl` / `imageAlt` / `imageCaption` / `imageCredits` → `image` / `alt` / `caption` / `credits`.

### Differences from the current site

- **Width caps.** The sources stacked 1440px, 75% and DisplayPicture's leaked 1300px. `wide` collapses these to their effective result, `min(75%, 1300px)`.
- **Caption alignment.** In `narrow` and `square`, only the `<img>` was capped at 664px, so the caption ran the full 1300px width and sat off the image's left edge. The whole figure is capped now, so the caption lines up with the image. The old behaviour was judged accidental.
- **Alt text.** The square and text-aligned sources dropped `alt` (it was never passed). The adapters should pass `imageAlt`.
- DisplayPicture's "No picture to load" placeholder → renders nothing.

### Caveats

- The square crop reaches into `FigureBlock` with `:deep(.figure-block__image)`, so it depends on that class name.
- `FigureBlock`'s fixed `sizes` / `width` (1150) replace the sources' 664px recipe, so `narrow` and `square` over-fetch about 1.5x, and the square no longer reserves its box through `width` / `height` attributes. Adding `sizes` / `width` / `height` props to `FigureBlock` in a follow-up would fix both.
- Per-section bottom margins stay in the adapters: the square and text-aligned `:has()` `scr-1024:mb-8`, the listicle's `mb-4rem/2rem`, and offers' `mb-[96px]`.

## Not consolidated

- **`Common/DisplayPicture.vue`:** no new component. A single captioned image is already covered by `design-system/FigureBlock.vue`, and its only extra behaviour (the 664px and square slots) is in `EditorialFigure`. It is still used by `AdvicePage/Sections/AdviceDetailOpener.vue` and `Story/components/SignUpForContent.vue` (which has a test asserting on it), so it stays in the site.
- **`OffersPage/Sections/OffersOfferDetailImage.vue`:** already uses `FigureBlock`. Only its wrapper's measure is generalised (the `EditorialFigure` `inset` variant). It currently has no importer and no `MainComponentsMap` key, so it looks unused.
- **`Common/youtubeAdIcon.vue`:** dead code, with no importers anywhere. The facade play button in `VideoEmbed` keeps the awards player's CSS-triangle button rather than this SVG.
- **`HomePage/components/InstagramPhotoFeed/InstagramPhotoFeed.vue` and `HomePage/Sections/InstagramPhotosSection.vue`:** too different. This is a data-fetching social feed (`useInstagram` plus an env access token, loading and error states, raw `<img>` square tiles) with a single consumer, not the captioned image/video pattern. A presentational square-thumbnail grid might fit alongside `ImageCardGrid`, but on its own it would replace only one file.
- **`Story/Sections/StoriesStoryTwoVerticalsImages.vue`:** a pure wrapper around StoryImages that passes dead hard-coded lorem-ipsum props. Covered by `MediaPair`; its adapter would map `data.componentData` straight onto `items`.

## Site bugs found

- `Common/DisplayVideo.vue`: `<style scope>` typo, so `.video-iframe` and `.image-container-75` leak globally; default iframe title is the placeholder `'Travel Agency Video Template (Editable)'`.
- `RangeBestAwards/awards-video-player.vue`: strips the query string from YouTube embed URLs; aria-label becomes `"Play video: "` when there is no title.
- `Story/Sections/StoriesStoryDetailVideoBlock.vue` and `OffersPage/Sections/OffersOfferDetailVideoBlock.vue`: unscoped `<style>` blocks leak `.ensemble-exclusive-book-label` and `*-desc` classes globally; rich-text `<p>` nested in `<p>`. The offers block always renders an empty `<p>` and `<h3>`.
- `HotelDetails/Sections/HotelDetailsSuplementaryVideoSection.vue`: scoped `.video-iframe { min-height: unset !important }` never reaches the child iframe.
- `Story/components/StoryImages.vue`: guards the second image with `imageUrl` instead of `imageUrl2`.
- `Story/Sections/StoriesStoryTwoVerticalsImages.vue`: passes hard-coded lorem-ipsum `:sectionData` that StoryImages never declares.
- `Story/Sections/StoriesStoryFullWidthSquareImage.vue`, `Story/Sections/StoriesStoryTextAlignedImage.vue`: never pass `alt`; caption runs wider than the 664px image.
