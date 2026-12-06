# Migration notes: listing heroes, featured story hero and travel guide opener

This family covers the heading block at the top of listing pages (story categories, directories, magazines), the homepage / inner-page featured story hero, and the travel-guide opener. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file or site import has been modified.

How these relate to existing DS components:

- **`PageIntro`** (h1 + standfirst) is the closest existing component, but it can't reproduce the listing heroes. It uses `fields` 96/72/48px with plain text; the listing heroes use the global `.subtitle-text-1` (Gibson 72px desktop, 48px mobile) and `.subtitle-text-3` with HTML, plus a header-clearing spacer. Hence `ListingPageHero`. Whether the two type scales should converge is a design decision.
- **`DetailPageHeader`** is a centred detail-page title with location and stars. It doesn't apply here.
- **`ImageCard` `featured`** already covers the MagazinesList card, so `ListingPageHero` takes it through the slot.
- **`HeroExcerpt`** (detail-heroes family) already reproduces `TravelGuides/components/ArticleExcerpt`, so `TravelGuideOpener` composes it.
- **`SectionHeaderWithCta`** (editorial-titles family) ports `TitleWithCTA` / `TitleH1WithCTA`. The Magazines heroes use `TitleH1WithCTA`; see the `ListingPageHero` notes.
- **`EditorialTitle` / `ArticleOpener`** cover the story/offer opener with the partner lockup at `display-text-3`. The travel-guide opener is `display-text-1`, has no byline and has its own image treatment, so it is kept separate.

Each component's `<style>` compiles through Tailwind (repo config) and Vue scoped-CSS with no errors. Selectors are flat because postcss has no nesting plugin. Each test file carries `// @vitest-environment happy-dom`.

Tests:

```sh
npm test -- run src/components/__tests__/ListingPageHero.test.js
npm test -- run src/components/__tests__/FeaturedStoryHero.test.js
npm test -- run src/components/__tests__/TravelGuideOpener.test.js
```

## ListingPageHero

### Files

- `design-system/ListingPageHero.vue`
- `design-system/ListingPageHero.stories.ts` (`Components/Heroes/ListingPageHero`)
- `design-system/__tests__/ListingPageHero.test.js` (5 tests)

### Replaces

- `StoryCategory/sections/StoryCategoryHeroSection.vue` + `StoryCategory/components/StoryCategoryHeroAnchor.vue` (live: `stories-theme-hero-story`; the anchor is also used in `AdvicePage/Sections/AdvicesAdviceFeaturedHeroStory.vue`)
- `NewStoryCategory/sections/StoryCategoryHeroSection.vue` + `NewStoryCategory/components/StoryCategoryHeroAnchor.vue`
- `HotelDirectory/sections/HotelDirectoryHeroSection.vue` + `HotelDirectory/components/HotelDirectoryHeroAnchor.vue`
- `CruiseLineDirectory/sections/CruiseLineDirectoryHeroSection.vue` + `CruiseLineDirectory/components/CruiseLineDirectoryHeroAnchor.vue`
- `ShipProfileDirectory/sections/ShipProfileDirectoryHeroSection.vue` + `ShipProfileDirectory/components/ShipProfileDirectoryHeroAnchor.vue`
- `Magazines/sections/MagazinesHeroSection.vue` and `Magazines/sections/MagazinesListHeroSection.vue` (heading plus media through the default slot; spacing is normalised, see below)

### Props / variants

- `title: string` (HTML) → `<h1 class="subtitle-text-1">`.
- `subtitle?: string` (HTML) → `<p class="subtitle-text-3">`, only rendered when set.
- `offset?: 'none' | 'sm' | 'md' | 'lg'`, default `lg`: desktop-only (≥1024px) spacer above the heading.
  - `lg` 14rem = StoryCategory (4rem wrapper margin + 2rem breadcrumb margin + 8rem breadcrumb row)
  - `md` 12.5rem = MagazinesHero (`mt-20` + `mt-sp-4xl`)
  - `sm` 8.2rem = MagazinesList (2rem + `pt-sp-l` + 4.2rem)
  - `none` = nested use (AdvicesAdviceFeaturedHeroStory)
- `bleed?: boolean`: drops the section gutters (`px-sp-m` / `scr-1024:px-sp-l`). The Magazines wrappers had no `.section-structure` gutters.
- Slot `breadcrumbs`: rendered inside the spacer.
- Slot `default`: media under the heading (`ImageCard` `featured`, an issue embed, a centred description).

### Mapping from the old components

- **Directory and story-category sections:** `title = data.componentData.title`, `subtitle = data.componentData.subTitle`.
- **Magazines:** `title = componentData.title`, `subtitle = componentData.subTitle` (both previously read by `TitleH1WithCTA` via inject).
  - List hero: the slot holds `<ImageCard variant="featured" heading-level="h2" :title="componentData.linkText2 || 'Range'" :href="componentData.linkUrl" :image="componentData.imageUrl" :image-alt="componentData.imageAlt" class="w-full max-w-sp-scr-1440">`.
  - Issue hero: the slot holds the `documentToHtmlString(componentData.description)` paragraph and the `componentData.imageUrl2` iframe, unchanged.
  - For pixel-exact magazines, compose `SectionHeaderWithCta variant="split" heading-level="h1"` plus the media directly instead (see Differences).
- **AdvicesAdviceFeaturedHeroStory** (nested use): `offset="none"`.

### Differences from the current site

- **Breadcrumbs.** `Story/Breadcrumbs.vue` hard-codes `style="display: none;"`, so in every source the breadcrumb row is only a vertical spacer. The component keeps the spacer and exposes a `breadcrumbs` slot; `BreadcrumbTrail` is the natural filler. The sources' breadcrumb arrays also had copy-paste errors (see Site bugs found).
- **The anchors' scoped CSS never applied.** All five `*HeroAnchor.css` files target `.hero-anchor-wrapper` (copied from TravelGuides), but the template root is `.title-wrapper`. CruiseLine and Hotel also `@import './StoryCategoryHeroAnchor'`, a file that doesn't exist in those folders. So the effective rendering was only the global type classes plus `!px-0 text-left mb-12`. That is what the component reproduces; the dead rules (`.image`, `.text`, `.title`, ShipProfile's `padding-left:20px`) are dropped.
- **Empty subtitle.** StoryCategory's anchor used `v-if="subTitle || !isMobileBreakPoint"` with `isMobileBreakPoint` never defined, so the `<p>` always rendered. It now renders only when there is a subtitle. The 3rem bottom rhythm (old `mb-12`) is kept as `pb-sp-xl` on the heading block, so the gap is the same with or without a subtitle.
- **Title→subtitle gap.** StoryCategory had none (its CSS was broken). `TitleH1WithCTA`, the deliberate original, had `py-sp-s`. The component uses `pt-sp-s`, which adds 8px on StoryCategory. `TitleH1WithCTA`'s `pr-1rem` below 1150px is dropped as accidental.
- **Section chrome** follows the live StoryCategory: `.body-container` (max 1280, centred), `.section-structure` gutters `px-sp-m` / `scr-1024:px-sp-l`, and `margin-bottom: .5rem` (the scoped override that beat `.section-structure`'s mb). The dead copies drifted: Hotel/CruiseLine had `px-2` / `px-0`; ShipProfile/NewStoryCategory had `px-0`.
- **Spacer height.** The dead directory/NewStoryCategory copies stacked `.inner { scr-1024:mt-sp-hd pt-sp-2xl }` on a 4rem row, about 21.9rem in total. Normalised to `lg` (14rem).
- **Spacer breakpoint.** The spacer appears at ≥1024px (`scr-1024`). The sources hid it at `max-width:1024px`, which included 1024 itself: a 1px boundary difference.
- **Magazines parity.** Their heading came from `TitleH1WithCTA` (`subtitle-text-3` with `py-sp-s` and no bottom margin). Below the heading the component always adds 3rem. MagazinesHero's description had `scr-1024:mt-sp-3xl` and the wrapper had `pb-sp-3xl`; those now belong to the slot content and the page.

### Caveats

- Visual comparison has not been run in a browser.
- Five of the replaced section/anchor pairs (Hotel, CruiseLine, ShipProfile, NewStoryCategory, and the dead copies' CSS) are not imported anywhere: no `MainComponentsMap` key or importer. They are mapped here for completeness, but could simply be deleted.

## FeaturedStoryHero

### Files

- `design-system/FeaturedStoryHero.vue`
- `design-system/FeaturedStoryHero.stories.ts` (`Components/Heroes/FeaturedStoryHero`)
- `design-system/__tests__/FeaturedStoryHero.test.js` (5 tests)

### Replaces

- `HomePage/components/HeroAnchor/HeroAnchor.vue` (+ `HeroAnchorTypeA.css`, `HeroAnchorTypeB.css`), with type-a and type-b as one prop-driven component. Used by `HomePage/Sections/HeroSection.vue` (type-a) and `HomePage/Sections/InnerHeroSection.vue` (type-b), and imported but unused in `TravelGuides/sections/FeaturedSlidersSection.vue`.

### Props / variants

- `variant: 'split' | 'wide'`:
  - `split` = type-a: homepage centre story, `scr-1024:w-[58%]` / `scr-1240:w-[53.53%]` column, 728:485 image, centred copy, h2, `pt-[7.25rem]` desktop.
  - `wide` = type-b: full-width inner hero, 1360:765 image, copy split 40% left/right, h3.
- `title` (HTML), `href?` (`<a>` when set, otherwise `<div>`), `image`, `imageAlt`, `category` (eyebrow), `description` (HTML; clamped to 2 or 3 lines), `authors: string[]` (byline "By A and B", same shape as `FeaturedStories`' `authors`).
- `headingLevel?`: defaults to h2 for `split`, h3 for `wide`.
- `priority?`: default `true` (eager, `fetchpriority=high`, as in the source).
- Exported types: `FeaturedStoryHeroVariant`, `FeaturedStoryHeroItem`.

### Mapping from the old components

The source pulled data via `inject('data')` → `componentData.featuredStories[0]` (`story`). The caller now resolves:

| Prop                 | Source                                                                                                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `href`               | `'/stories/' + story.slug`                                                                                                                                                 |
| `image` / `imageAlt` | `story.cardImage` / `story.cardImageAlt`                                                                                                                                   |
| `title`              | `story.listingTitle \|\| story.title`                                                                                                                                      |
| `description`        | `story.subTitle`                                                                                                                                                           |
| `authors`            | `[story.author?.fields.name, story.secondAuthor?.fields.name]`; empty names are filtered                                                                                   |
| `category`           | `story.type === 'Theme'` → `story.theme.fields.name`; `'Advice'` → `story.advice.fields.name`; `'Travel Guide'` → `story.destination.fields.name`; otherwise `'itinerary'` |
| `variant`            | `HeroSection` → `split`; `InnerHeroSection` → `wide`                                                                                                                       |

Image `width` / `height` / `sizes` per variant are copied verbatim, including the long `split` sizes string.

### Differences from the current site

- Tokens instead of raw values: `text-5xl` → `text-display-5 leading-none` (same 3rem / lh 1); `pb-2` → `pb-sp-s`; `mt-8` → `mt-sp-l`.
- **Source conflict.** Type-b's image had `scr-320:mb-sp-sm scr-320:mb-0`. Tailwind's class order makes `mb-sp-sm` win (verified with the Tailwind CLI), so the effective `mb-sp-sm` is kept.
- Dead rules dropped: `.text`, the duplicate `scr-1440:w-3/4`, and `.caption-text-2`. The no-op `captionClasses` ternary (both branches were `caption-text-1`) is gone.
- **Title hover underline** now applies to both variants explicitly. Before, type-a set it in its own CSS and type-b relied on the global `a h3:hover` rule.
- The byline keeps "and" lower-case inside the `capitalize` byline via a `text-transform:none` joiner, as the source's inline style did.
- The caption and description render only when present; the source always rendered them.

### Caveats

- `HomePage/Sections/HeroSection.vue` positions the hero with `.hero-section-wrapper > .hero-anchor-wrapper { grid-area:1/1; align-self:start }`. On migration that selector must target `.featured-story-hero`.
- The `split` top padding (7.25rem) is coupled to `restingTop` in `Common/RangeHeaderLogo/RangeHeaderLogoStore.ts` and to AnchorMosaic's padding (documented in a code comment).
- With a non-default `headingLevel`, the global h2/h3 base line-heights below 768px differ slightly.

## TravelGuideOpener

### Files

- `design-system/TravelGuideOpener.vue`
- `design-system/TravelGuideOpener.stories.ts` (`Components/Heroes/TravelGuideOpener`)
- `design-system/__tests__/TravelGuideOpener.test.js` (3 tests)

Composes `Common/CloudinaryImage.vue` and `design-system/HeroExcerpt.vue` (`standard`).

### Replaces

- `TravelGuides/sections/TravelGuidesHeroSection.vue` (map keys `travel-guides-hero`, `travel-guides-guide-opener`; also used in `TravelGuides/TravelGuidesStatic.vue`)
- `TravelGuides/components/TravelGuidesHeroAnchor/TravelGuidesHeroAnchor.vue` (+ `TravelGuidesHeroAnchorA.css`)
- Their use of `TravelGuides/components/ArticleExcerpt/ArticleExcerpt.vue`, via `HeroExcerpt`.

### Props / variants

No variants: the source only ever passed `type-a`.

- `title` (HTML) → `h1.display-text-1`, centred.
- `eyebrow?` (HTML) → `caption-text-3`, uppercase, centred.
- `partnerName?` → "RANGE / x / {partnerName}" lockup (`text-caption-3`, uppercase, 5.6px tracking).
- `image`, `imageAlt` → 1360×765, `sizes="(min-width: 1440px) 1020px, (min-width: 1024px) 75vw, 100vw"`; square + `object-cover` on mobile, 1360:765 at `max-w-[75%]` from 1024px.
- `description?`: pre-rendered HTML.
- Slot `breadcrumbs`.

### Mapping from the old components

| Prop                 | Source                                                        |
| -------------------- | ------------------------------------------------------------- |
| `title`              | `data.componentData.title`                                    |
| `eyebrow`            | `data.componentData.topTitle`                                 |
| `partnerName`        | `content.partnerIntegratedContent ? content.partnerName : ''` |
| `image` / `imageAlt` | `componentData.imageUrl` / `componentData.imageAlt`           |
| `description`        | `renderRichTextWithTargets(componentData.description)`        |

The chrome is reproduced exactly: `.section-structure` (TravelGuides values: `mb-sp-2xl` / `scr-1024:mb-sp-xl`, `px-sp-m` / `px-sp-l`), `.body-container`, and `.inner` `pt-sp-l` / `scr-1024:mt-sp-hd pt-sp-2xl`. The excerpt's `.inner-bottom-spacer` margin (`mb-sp-l` / `mb-sp-2xl`) is applied to `HeroExcerpt`.

### Differences from the current site

- **Description in SSR.** The source rendered the description in `onMounted`, so the excerpt was missing from the SSR/prerender HTML. Compute it before render.
- `HeroExcerpt` uses a `div` rather than ArticleExcerpt's `<p>`. Rich text arrives wrapped in `<p>`, so the old markup nested `<p>` in `<p>`, which is invalid.
- Dropped: the debug `console.log(props.content)` in `onMounted`, and the unused `.title` / `.text` / `.text-wrapper` rules.
- The outer `.inner` is now an explicit `w-full` flex column; before, it was a shrink-to-fit block, which ends up the same width in practice.
- The image and excerpt render only when set; the source always rendered them, and an empty excerpt still carried the bottom margin.

### Caveats

- `EditorialTitle` / `ArticleOpener` share the partner-lockup + eyebrow + h1 idea at `display-text-3`. If design wants one editorial opener, `TravelGuideOpener` could become a `guide` variant there; that decision sits with those components.

## Not consolidated

- **`HomePage/Sections/HeroSection.vue`:** page composition (sr-only h1 + `FeaturedStoryHero` `split` + AnchorMosaic in one grid cell, plus header-logo animation via `RangeHeaderLogoStore` / `UIstore`). Its hero part is covered by `FeaturedStoryHero`. The mosaic belongs to the grids family, and the store coupling isn't DS material.
- **`HomePage/Sections/InnerHeroSection.vue`:** composition of `TitleWithCTA` (covered by `SectionHeaderWithCta`) + `FeaturedStoryHero` `wide` + AnchorsGrid (grids family). It has no markup of its own beyond the wrapper.
- **`Story/Breadcrumbs.vue`** (used by every hero): hard-codes `display:none`. Left to `BreadcrumbTrail` through the new `breadcrumbs` slots.
- **Dead code:** `HotelDirectoryHeroSection`, `CruiseLineDirectoryHeroSection`, `ShipProfileDirectoryHeroSection`, `NewStoryCategory/sections/StoryCategoryHeroSection` and their anchors have no importer and no `MainComponentsMap` key. The live directory pages use `*ListGrid.vue` with `TitleH1WithCTA`. They are mapped onto `ListingPageHero` above, but deletion is the simpler fix.

## Site bugs found

- `Story/Breadcrumbs.vue`: hard-codes `style="display: none;"`, so breadcrumbs only act as a vertical spacer.
- CruiseLine and ShipProfile directory heroes: breadcrumb arrays say "Hotel Directory" (copy-paste error), and the middle crumb has no url.
- All five `*HeroAnchor.css` files target `.hero-anchor-wrapper`, but the template root is `.title-wrapper`, so none of the scoped CSS applies. CruiseLine and Hotel also `@import './StoryCategoryHeroAnchor'`, which doesn't exist in those folders.
- `StoryCategory/components/StoryCategoryHeroAnchor.vue`: `v-if="subTitle || !isMobileBreakPoint"` uses an undefined `isMobileBreakPoint`, so an empty `<p>` always renders.
- `HomePage/components/HeroAnchor/HeroAnchor.vue` type-b: conflicting `scr-320:mb-sp-sm scr-320:mb-0` classes.
- `TravelGuides/components/TravelGuidesHeroAnchor/TravelGuidesHeroAnchor.vue`: description rendered in `onMounted` (missing from SSR/prerender); `<p>` nested in `<p>`; debug `console.log(props.content)`.
