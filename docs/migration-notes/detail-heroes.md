# Migration notes: detail-page heroes

This family covers the hero at the top of ship-profile and cruise-line detail pages, plus the rich-text excerpt (standfirst) used under detail and travel-guide heroes. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file has been modified.

The hotel hero is already built from design-system pieces: `HotelDetails/Sections/HotelDetailsHeroSection.vue` uses `DetailPageHeader`, `ShareBar` and `HotelDetailsHeroAnchor`, and that anchor is only a wrapper around `ImageGallery`. Only the ship and cruise-line heroes and the four `ArticleExcerpt` copies were genuinely duplicated, so those are what this family consolidates.

Both components' scoped styles compile through Tailwind and nesting, so every `@apply` token resolves.

Tests:

```sh
npm test -- run src/components/__tests__/HeroExcerpt.test.js
npm test -- run src/components/__tests__/DetailHero.test.js
```

## HeroExcerpt

### Files

- `design-system/HeroExcerpt.vue`
- `design-system/HeroExcerpt.stories.ts`
- `design-system/__tests__/HeroExcerpt.test.js`

### Replaces

- `HotelDetails/Components/HeroAnchor/ArticleExcerpt.vue` (unused)
- `ShipProfileDetails/Components/HeroAnchor/ArticleExcerpt.vue`
- `CruiseLineDetails/Components/HeroAnchor/ArticleExcerpt.vue`
- `TravelGuides/components/ArticleExcerpt/ArticleExcerpt.vue` (also imported, in commented-out code, by `AdvicePage/.../AdvicesAdviceFeaturedHeroStory.vue` and `StoryCategory/sections/StoryCategoryHeroSection.vue`)
- The inline `.hotel-hero__description` block in `HotelDetails/Sections/HotelDetailsHeroSection.vue` (as the `lead` variant)

### Props / variants

- `html: string`: pre-rendered rich text. Nothing renders when it is empty.
- `variant: 'standard' | 'lead'`, default `standard`:
  - `standard`: centred `body-text-2 tg`. Full width, then 80% from `scr-1024`.
  - `lead`: the hotel standfirst. `font-secondary text-body-3 font-light leading-[1.4]`, width `min(100% - 32px, 860px)`, then 100% width at 22px at ≤767px. Inner `<p>` margins are 0.

### Mapping from the old components

| Old usage                                                                        | New usage                                                              |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `<ArticleExcerpt :data="{ excerpt: description }" type="type-a" />` (all copies) | `<HeroExcerpt :html="description" />` (the `type` prop was never read) |
| Hotel `v-html="description"` in `.hotel-hero__description`                       | `<HeroExcerpt variant="lead" :html="description" />`                   |

### Differences from the current site

- The four `ArticleExcerpt` files are identical except the dead hotel copy, which added `word-wrap` / `overflow-wrap: break-word` / `hyphens: auto`. `overflow-wrap: break-word` is kept because it only affects overlong words. `hyphens: auto` is dropped because it would change typography on the live ship, cruise-line and travel-guide pages.
- The body element is now a `<div>`, not a `<p>`. The sources put `renderRichTextWithTargets` output (a set of `<p>` blocks) inside a `<p>`, which is invalid HTML.
- The root is `w-full`. In the sources the wrapper was fit-content inside the ship and cruise flex columns, which made the 80% measure circular. TravelGuides already rendered it full width.
- `scr-1024:gap-sp-m` on the `<p>` is dropped: it had no effect because the element is not flex.
- It renders nothing when the HTML is empty. The sources rendered an empty `<p>` that still carried its bottom margin.

### Caveats

- Margins stay with the caller: `inner-bottom-spacer` on ship and travel guides, `mb-8` on cruise lines. `DetailHero` applies them itself.

## DetailHero

### Files

- `design-system/DetailHero.vue`
- `design-system/DetailHero.stories.ts`
- `design-system/__tests__/DetailHero.test.js`

### Replaces

Section, title, image, share bar and excerpt for both pages:

- `ShipProfileDetails/Sections/ShipProfileDetailsHeroSection.vue` and `ShipProfileDetails/Components/HeroAnchor/ShipProfileDetailsHeroAnchor.vue` (+ `.css`)
- `CruiseLineDetails/Sections/CruiseLineDetailsHeroSection.vue` and `CruiseLineDetails/Components/HeroAnchor/CruiseLineDetailsHeroAnchor.vue` (+ `.css`)

### Props / variants

- `title` (HTML, `h1`), `eyebrow` (HTML), `eyebrowHref`. With an href the eyebrow is an underlined link that turns `#727578` on hover; without one it is a `<p>`.
- `image`, `imageAlt`, `imagePriority` (default `true`).
- `description` (HTML, rendered through `HeroExcerpt`).
- `shareButtons` (default `['facebook','x','link']`, the `ShareBar` default; `[]` hides the bar), `shareUrl`.
- `variant: 'compact' | 'spacious'`, default `compact`:
  - `compact` (ship profile): 32px title→image gap (8px under 576px). Heading margin-bottom `sp-l` only between 576 and 1023px. Landscape 1360:583 image at every width. Share→excerpt gap 64px (16px with a 20px top margin under 576px). Excerpt margin-bottom `sp-l` / `sp-2xl`. Section margin-bottom 16px under 576px.
  - `spacious` (cruise line): 96px title→image gap. Image is square and capped at 361px below 1024px, then 1360:583 capped at 1360×583. Share block has margin-top 32px and a 32→64px gap. Excerpt margin-bottom `sp-l`.
- `#media` slot: replaces the single image, for example with `ImageGallery` (see the `WithGallery` story).
- Exported types: `DetailHeroVariant`, `DetailHeroShareButton`.
- Composes `CloudinaryImage`, `ShareBar` and `HeroExcerpt`. The root keeps the page-global `body-container` class, which comes from `Pages/Main.vue`.

### Mapping from the old components

**Ship profile:**

| Prop          | Source                                                                       |
| ------------- | ---------------------------------------------------------------------------- |
| `title`       | `content.name`                                                               |
| `eyebrow`     | `content.cruiseLine?.fields.name`                                            |
| `eyebrowHref` | `content.cruiseLine ? '/cruise-line/' + content.cruiseLine.fields.slug : ''` |
| `image`       | `content.cardImage`                                                          |
| `imageAlt`    | `content.imageAlt`                                                           |
| `description` | `renderRichTextWithTargets(content.description)`                             |
| `variant`     | `'compact'`                                                                  |

`ShipProfileDetails.vue` passes `use-carousel="true"`, which was never read. The `#media` slot can now honour it.

**Cruise line:**

| Prop          | Source                                           |
| ------------- | ------------------------------------------------ |
| `title`       | `content.name`                                   |
| `image`       | `content.photoGallery?.[0]?.image`               |
| `imageAlt`    | `content.name \|\| 'Cruise line image'`          |
| `description` | `renderRichTextWithTargets(content.description)` |
| `variant`     | `'spacious'`                                     |

### Differences from the current site

- **Empty gallery.** The cruise-line source crashes when `photoGallery` is empty. `DetailHero` omits the media block.
- **Title size.** The ship's scoped `.display-text-1 { font-size: var(--Size-Display-Display-3, 72px) }` overrides the global responsive class, and the variable is undefined, so the ship title was 72px even on phones (an accident). Both variants now use the cruise line's responsive size, `text-display-5` (48px) going to `text-display-3` (72px). The breakpoint is `scr-768` (min-width 768) instead of the source's `max-width: 768px`, so it differs by 1px at exactly 768px.
- **Section padding.** Ship `SectionsStructure.css` uses `scr-320:px-sp-s` (8px) and cruise uses `px-sp-m` (16px). `sp-m` is kept, matching the hotel hero's 16px mobile gutter.
- **Inner width.** `.inner` is now `w-full max-w-sp-scr-1440`. The sources had no width and leaned on `width: 100%` patches on the anchor wrapper; the cruise CSS comments on exactly this bug.
- **Cruise `sizes`.** `(min-width: 1024px) 1360px, 361px` overstated the slot between 1024 and 1440px. It is now `(min-width: 1440px) 1360px, (min-width: 1024px) 100vw, 361px`. The ship value is unchanged.
- **Image loading.** The hero image now loads eagerly with `fetchpriority=high` by default (`imagePriority`). Both sources lazy-loaded what is the LCP image.
- **Eyebrow markup.** The ship's `<a><u><p>` became a single `<a class="caption-text-1">` with `text-decoration: underline`.
- **Dropped no-ops:** `pointer-events-auto`, `h-full`, the gap on single-child containers, the unused `.subtitle-4`, `.uppertitle`, `.caption-text-3`, `.text`, `.text-wrapper` and `.title` rules, the `.mobile-visible` / `.breadcrumbs-wrapper` rules, and the `provide('data' / 'content')` calls (nothing in the hero injects them).
- **Colour.** `color: var(--color-primary)` (#020617) on the root. The cruise title used `var(--Colours-Primary, #020617)`, which resolves to the same value.

### Caveats

- The `body-container` max-width is only defined in `Pages/Main.vue`, so Storybook renders the hero full width.
- Under `spacious`, the `#media` slot inherits the 361px mobile cap.
- The hotel hero is not covered (see Not consolidated).

## Not consolidated

- **`HotelDetails/Components/HeroAnchor/HotelDetailsHeroAnchor.vue`:** already covered by `ImageGallery`. It is just `<ImageGallery :images="content.photoGallery" label="Hotel photo gallery" autoplay />` inside a full-width div.
- **`HotelDetails/Sections/HotelDetailsHeroSection.vue`:** already composed of design-system components (`DetailPageHeader`, `ShareBar`, `ImageGallery`), and its layout is unique: it slots in the AtAGlance section and reorders children on mobile. Folding it into `DetailHero` would need a third variant plus header and aside slots. Its description block is covered by `HeroExcerpt variant="lead"`. Its header is not merged into `DetailHero`'s heading because `DetailPageHeader`'s typography differs (20px letter-spaced location, 72/40px title, star rating).
- **`HotelDetails/Components/HeroAnchor/ImagesCarousel.vue`:** dead code. Its role was taken over by `ImageGallery`, which covers it (slides with url/alt/caption, prev/next arrows).
- **`ShipProfileDetails/Components/HeroAnchor/ImagesCarousel.vue` and `CruiseLineDetails/Components/HeroAnchor/ImagesCarousel.vue`:** unused (no imports anywhere) and buggy (see Site bugs found). Already covered by `ImageGallery`: map the string URLs to `{ url }`.
- **`Buttons/ViewImages.vue`:** unused and broken (see Site bugs found).
- The AtAGlance, Recommendations accordion and related-stories sections are out of scope here; other families cover them (see the content-blocks notes).

## Site bugs found

- `ShipProfileDetails` hero: the scoped `.display-text-1` override uses an undefined variable, so the title is 72px on phones.
- `CruiseLineDetails/Sections/CruiseLineDetailsHeroSection.vue`: crashes when `photoGallery` is empty.
- All `ArticleExcerpt.vue` copies: rich-text `<p>` blocks rendered inside a `<p>` (invalid HTML).
- Ship and cruise-line heroes lazy-load the LCP image.
- `ShipProfileDetails.vue` passes `use-carousel="true"`, which nothing reads.
- `ShipProfileDetails/Components/HeroAnchor/ImagesCarousel.vue` / `CruiseLineDetails/Components/HeroAnchor/ImagesCarousel.vue`: read `data.componentData.ImagesList` once in `onMounted`, use `<div>` arrows instead of buttons, and position the arrows at a fixed `bottom-28`.
- `Buttons/ViewImages.vue`: imports `@/components/BaseModal.vue` and `@/components/SlideShow.vue`, neither of which exists; also uses a hard-coded `#4C5F71` colour and the Vue 2 `@click.native`.
