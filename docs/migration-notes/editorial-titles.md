# Migration notes: editorial titles, section headers, quotes and breadcrumbs

This family covers section headings (with and without a CTA), the story/offer opener title block, editorial quotes and the breadcrumb trail. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file or site import has been modified.

Each new `<style>` block compiles with the project Tailwind config. The original `TitleWithCTA` CSS was also compiled to confirm the cascade: Tailwind emits plain declarations after `@apply`'d responsive rules, and those declarations win. Story copy is generic placeholder text with no real names.

Tests:

```sh
npm test -- run src/components/__tests__/SectionHeading.test.js
npm test -- run src/components/__tests__/SectionHeaderWithCta.test.js
npm test -- run src/components/__tests__/EditorialTitle.test.js
npm test -- run src/components/__tests__/EditorialQuote.test.js
npm test -- run src/components/__tests__/BreadcrumbTrail.test.js
```

## SectionHeading

### Files

- `design-system/SectionHeading.vue`
- `design-system/SectionHeading.stories.ts`
- `design-system/__tests__/SectionHeading.test.js`

### Replaces

- `Listicles/components/SectionTitle.vue`
- `Listicles/components/SectionTitleH1.vue`

### Props / variants

- `title` (HTML), `subtitle` (HTML, optional).
- `headingLevel: 'h1' | 'h2' | 'h3'`, default `h2`. This is the only difference between the two sources.

### Mapping from the old components

| Old component    | New usage                                |
| ---------------- | ---------------------------------------- |
| `SectionTitle`   | `<SectionHeading headingLevel="h2" … />` |
| `SectionTitleH1` | `<SectionHeading headingLevel="h1" … />` |

Map `data.componentData.title` / `.subTitle` to `title` / `subtitle`.

Markup and classes are unchanged: `relative flex w-full flex-col items-center` > `max-w-sp-scr-1440 flex flex-col gap-sp-l` > title `subtitle-text-1`, subtitle `subtitle-text-3 whitespace-pre-line`, with nested `p` getting `mb-sp-m`.

The `containerClasses` / `titleClasses` / `subTitleClasses` array props are dropped. Every live caller uses the defaults. `AdvicesAdviceHeader` and `StaticPageContent` forward props that are always the defaults (and `StaticPageContent` forwards ones it never declares). The only caller that overrides them is the dev-only `ListiclesTemplate`, which maps to `EditorialTitle`.

### Differences from the current site

- **Subtitle element.** `SectionTitle` always rendered an `<h3>`, even when empty: a fake heading, and the empty `h3` added an extra 32px gap (e.g. `StoryImages` passes only a title). `SectionTitleH1` rendered a `<p>` only when the subtitle was non-blank. The component renders a `<div>` only when non-blank (a div because the subtitle is rich text containing `<p>`s). Visual type is the same, because `.subtitle-text-3` beats the base `h3` element rule.
- The root is `<header>` instead of `<section>`.

### Caveats

- Callers that relied on the empty-`h3` gap lose 32px under a title-only heading.

## SectionHeaderWithCta

### Files

- `design-system/SectionHeaderWithCta.vue`
- `design-system/SectionHeaderWithCta.stories.ts`
- `design-system/__tests__/SectionHeaderWithCta.test.js`

### Replaces

- `HomePage/components/TitleWithCTA/TitleWithCTA.vue`
- `HomePage/components/TitleWithCTA/TitleH1WithCTA.vue`

### Props / variants

- `variant: 'split' | 'stacked' | 'plain' | 'compact'`.
- `headingLevel: 'h1' | 'h2' | 'h3'`, default `h2`; use `h1` where callers used `TitleH1WithCTA`.
- `title`, `subtitle` (HTML), `ctaText`, `ctaHref`.
- `mobileTitleCenter`: the site's `mobile-title-center` modifier class.

### Mapping from the old components

| Old type / modifier   | New props                        |
| --------------------- | -------------------------------- |
| `type-a`              | `variant="split"`                |
| `type-b`              | `variant="stacked"`              |
| `type-d`              | `variant="plain"`                |
| `type-e`              | `variant="compact"`              |
| `TitleH1WithCTA`      | `headingLevel="h1"`              |
| `no-cta-button`       | omit `ctaText` / `ctaHref`       |
| `no-subtitle`         | omit both `subtitle` and the CTA |
| `mobile-title-center` | `mobileTitleCenter`              |

Data is now plain props. The sources `inject('data')` and read `componentData.title` / `subTitle` / `linkText` / `linkUrl`; pass these as `title` / `subtitle` / `ctaText` / `ctaHref`.

### Differences from the current site

- **No fallback CTA.** The sources had a hard-coded fallback CTA ("View all Stories" → `/stories`). It is gone: pass the CTA explicitly.
- **`no-subtitle` in `type-b`** hid the whole dek+CTA row, so with no subtitle and no CTA the row is no longer rendered at all.
- `plain` and `compact` never render a CTA, matching the source's `.cta-button { hidden }`.
- **CSS ported literally**, renamed to BEM, so the cascade matches, including these quirks:
  - The `type-a` root is `display: contents`. `contents` beats `flex`, so its height, padding and absolute-position rules are inert, and the title and dek row lay out in the parent.
  - The `type-a` subtitle's `font-size: 1.125rem` beats `scr-320:text-sml` (verified in compiled output).
  - `pointer-events-none` on the wrapper.
- **Empty dek spacer.** "On desktop, an empty dek still renders as a spacer" previously depended on `uiStore.getIsMobileBreakpoint` (<1024) through `v-if`. The component always renders the `<p>`, and an empty one gets `scr-320:hidden scr-1024:block`: same breakpoint, no Pinia store, and correct on resize. The spacer row is kept for `split` only; other variants drop the row when there is neither a subtitle nor a CTA.
- **CTA element.** `TitleWithCTA` used `CtaButton secondary`. `TitleH1WithCTA` used a raw `<button><a>` (nested interactive elements), never visible because every H1 caller passes `no-cta-button`. The component uses `CtaButton` for both.
- **Padding drift.** `type-a` declared `padding-right: 2rem` at ≤1024 and then `1rem` at ≤1150. The later rule always won, so only `1rem` at ≤1150 is kept.

### Caveats

- Two parent-context hacks from the scoped CSS are not ported:
  - `.advice-section-wrapper .subtitle { padding-top: 15px; min-height: 32px }` (AdviceSection). Reproduce it from the caller with `[&_.section-header-cta__intro]:pt-[15px] [&_.section-header-cta__intro]:min-h-[32px]`.
  - `.inner-bottom-spacer { margin-bottom: 2rem !important }`, which overrode the global spacer. It only has an effect on non-`contents` variants (AdviceSection `type-d`); that caller should use `!mb-sp-l`.
- Callers' `[&_h3]:…` utilities target an `h3` that never exists (the title is an `h2`), so they are no-ops today.
- `design-system/FeaturedStories.vue` has its own internal copy of the `split` header pattern (h2 `subtitle-text-1`, dek, `CtaButton` hard right). It could compose this component later; it has not been changed.

## EditorialTitle

### Files

- `design-system/EditorialTitle.vue` (exported type `EditorialTitleAuthor`)
- `design-system/EditorialTitle.stories.ts`
- `design-system/__tests__/EditorialTitle.test.js`

### Replaces

- `Story/components/StoryTitle.vue` (used by StoriesStoryOpener and listiclesListicleStoryOpener)
- `OffersPage/components/OffersOpenerTitle.vue`
- The editorial `SectionTitle` usage in the dev-only `Listicles/ListiclesTemplate.vue`: `topTitle`, `display-text-3` font-light centred title, `body-text-2` dek, max ~855px.

### Props / variants

- `variant: 'story' | 'offer'`
- `title`, `eyebrow`, `description` (HTML)
- `partnerName`
- `authors: { name, href? }[]`, `date`
- `headingLevel: 'h1' | 'h2'`, default `h1`
- `titleMaxWidth`: default 860px for `story`, 856px for `offer`

### Mapping from the old components

**StoryTitle** → `variant="story"`:

| Prop            | Source                                                                                |
| --------------- | ------------------------------------------------------------------------------------- |
| `eyebrow`       | `topTitle`                                                                            |
| `titleMaxWidth` | `storyTitleWidth` (`componentData.storyTitleWidth + 'px'`)                            |
| `description`   | the description                                                                       |
| `authors`       | `[{ name: author, href: '/authors/' + authorSlug }, { name: secondAuthor, href: … }]` |
| `date`          | `updatedAt`                                                                           |
| `partnerName`   | `partnerIntegratedContent ? partnerName : ''`                                         |

Kept from StoryTitle: the `text-caption-3` kicker with `tracking-[5.6px]`, the title at 3rem ≤1024, the description with `px-2` ≤1024, and the byline as `caption-text-1` with underlined author links. The story gap of `gap-sp-l md:gap-sp-2xl` came from the parent `.story-title-inner` (StoryTitle was a fragment); it is now internal.

**OffersOpenerTitle** → `variant="offer"`, with `eyebrow` ← `uppertitle` (`componentData.topTitle`). Kept: `caption-text-3 font-normal tracking-[5.6px] uppercase`, `display-text-3` light title, `max-w-[856px]`, `gap-sp-m`, `text-primary`.

### Differences from the current site

- The kicker is a `<p>`. StoryTitle used a `<label>` with no form control.
- StoryTitle's `topTitle` defaulted to `' '` and always rendered an empty label, which used up one flex gap. The eyebrow is now omitted when blank.
- The byline omits `| date` when there is no date. The source printed a dangling `|`.
- Any number of authors is supported, joined with "and".
- The description is a `<div>` (rich text).
- The unused `subtitle` prop (commented out in the source) is dropped.
- OffersOpenerTitle's unused `StarIcon` import (its stars are commented out) is dropped.

### Caveats

- The two sources genuinely differ at mobile, and these differences are kept per variant. Worth a design decision on whether to unify:
  - Title: story 48px vs offer 64px.
  - Kicker: story `text-caption-3` is a fixed 20px; offer `caption-text-3` is 16px mobile → 20px desktop.
- `design-system/DetailPageHeader` (hotel detail) is a close cousin of `offer`, but it uses a different kicker tracking (3.6px), mobile size (40px) and gap, and adds a star rating, so it was not reused.

## EditorialQuote

### Files

- `design-system/EditorialQuote.vue`
- `design-system/EditorialQuote.stories.ts`
- `design-system/__tests__/EditorialQuote.test.js`

### Replaces

- `HomePage/components/QuoteComponent/QuoteComponent.vue`
- `HomePage/QuoteFullPageA.vue`
- `Story/components/StoryQuote.vue`
- The presentational part of `HomePage/Sections/QuoteSection.vue`, `TravelGuides/sections/RangeRecommendsQuoteSection.vue` and `Story/Sections/InPageContentBreak.vue`. These remain the Contentful section adapters: they convert rich text and own section margins.

### Props / variants

- `variant: 'statement' | 'pull' | 'inline'`
- `text` (HTML)
- `attribution`

### Mapping from the old components

**`statement`** = QuoteSection `homepage-statement-block` (QuoteComponent + `bg-primary`):

- `text` ← `documentToHtmlString(componentData.description, {H2 → p})`.

**`pull`** = QuoteSection `quote-block` and RangeRecommendsQuoteSection:

- `attribution` ← `componentData.authorName`.
- RangeRecommendsQuoteSection hard-codes a named attribution and reads `static/data/TravelGuidesQuoteData` (and calls `provide` inside `onMounted`, which has no effect, so it shows the placeholder). Its caller should pass both `text` and `attribution` explicitly.

**`inline`** = StoryQuote → QuoteFullPageA with `noPaddings` and a white background:

- InPageContentBreak → `variant="inline"` with `text` ← `documentToHtmlString(componentData.description)`.

### Differences from the current site

- **`statement` padding** is ported literally, so the trailing `padding-top/bottom: 140px` wins over `py-sp-4xl` / `py-[238px]` at every width (verified by compiling). Horizontal padding is 48px mobile and 290px desktop.
- **`statement` paragraph type** matches the effective global rules from `_text.css`: `.mission-statement p` (4rem/4rem/300) and the ≤1024 `.quote-text-container p` (2rem/2rem, centred). It is applied in scoped CSS rather than through those global hook classes. QuoteComponent's own scoped `6rem !important` rule never matched v-html'd content, so it is not ported. `statement` renders as a `<div>`, not a `<blockquote>`.
- **`pull`** bakes in QuoteComponent with `no-paddings` plus the caller's `[&_p]` utilities: `w-3/4`, centred, gibson 300 italic black, 32px → 52px at 1024, line-height 2rem → 4rem from the globals, `mb-sp-m`. The author becomes `attribution` (`text-caption-1 font-secondary`) in a `<figcaption>` with `gap-sp-l`; previously it was a sibling `<p>`.
- **`inline`**: `display-text-5 leading-[140%] text-black max-w-[1128px]`, inner `max-w-sp-scr-1440 scr-320:px-sp-m`.
- **Semantics.** `<figure>` / `<blockquote>` / `<figcaption>`. The sources injected rich-text `<p>`s into a `<p>` (invalid nesting).
- QuoteFullPageA's arbitrary `background` / `classes` props are replaced by variants. Its default dark mode (`rgba(2,6,23,1)` background with white `display-text-4`) was unused (its only importer is StoryQuote) and is covered by `statement`, since `--color-primary` is the same colour.

### Caveats

- The `pull` `mt-xl` class used by QuoteSection is not a real token (it was a no-op).
- QuoteSection's `quote-spacing` (`margin-top: 10rem`) and the `section-structure` margins stay with the section wrapper.
- At exactly 1024px the source used `max-width: 1024px` for line-height and `min-width: 1024px` for size. This is reproduced as-is.

## BreadcrumbTrail

### Files

- `design-system/BreadcrumbTrail.vue` (exported type `BreadcrumbTrailItem`)
- `design-system/BreadcrumbTrail.stories.ts`
- `design-system/__tests__/BreadcrumbTrail.test.js`

### Replaces

- `Story/Breadcrumbs.vue` (17 importers)
- `Story/components/Breadcrumbs.vue` (4 importers)

### Props / variants

- `items: { label, href? }[]`
- `mobile: 'collapse' | 'hide'`, default `collapse`

### Mapping from the old components

- `items` ← the callers' `{ label, url }` arrays (rename `url` → `href`).
- `Story/Breadcrumbs.vue` → `mobile="hide"`. It had `max-lg:hidden` plus dead first/last rules.
- `Story/components/Breadcrumbs.vue` → `mobile="collapse"`: below 1024 only the first and last crumbs show.
- Shared styling: `caption-text-1`, `gap-sp-sm`, `max-w-sp-scr-1440`.

### Differences from the current site

- **Breadcrumbs become visible.** Both sources hard-code `style="display: none"`, so breadcrumbs are invisible site-wide today. `BreadcrumbTrail` renders visibly (see Caveats).
- `capitalize` (from the 17-importer version) applies to both.
- Markup is now `<nav aria-label="Breadcrumb"><ol><li>` with `aria-current="page"` on the last crumb and an `aria-hidden` separator.
- A crumb without `href` renders as text. The sources linked to `'#'`.
- The second version's hard-coded demo default items (which used real place copy) are removed.
- The unused `inject('data')` is removed.

### Caveats

- Callers should keep `BreadcrumbTrail` behind a `v-if` or flag until a design decision is made. Swapping it in directly would surface breadcrumbs on about 20 page types.
- Layout offsets are not baked in; callers pass them as classes:
  - `pt-sp-2xl scr-1024:mt-sp-hd` (from the second version)
  - `padding-right: 2rem` ≤1150 (from the first version)

## Not consolidated

- **`Story/components/BetweenLinesDivider.vue`:** a single source, already a reusable primitive with 7 importers. A DS copy would replace only one component, which breaks the two-or-more rule. Recommended follow-up: move it into the DS as-is, with typed `width: 'wide' | 'narrow'` (1440 / 1128) and `padding: 'default' | 'roomy' | 'vertical' | 'none'` props in place of the `classes` / `paddings` arrays. The arrays in use are default, `['p-sp-xl']`, `['py-sp-xl']` and `[]`.
- **`Story/Sections/InPageContentBreak.vue`:** a quote, not a divider. Its rendering is covered by `EditorialQuote` (`inline`). The file itself stays as the Contentful adapter (`in-page-content-break`).
- **`HomePage/Sections/QuoteSection.vue`, `TravelGuides/sections/RangeRecommendsQuoteSection.vue`:** Contentful/section adapters. Their presentation is covered by `EditorialQuote` (`statement` / `pull`).
- **`Story/StoryTitleTemplate.vue`:** dev-only page template (`dev-only-story-template`) that composes many sections; not a title component. It also passes props (`:title`, `:text`, `:buttonText`) that `TitleWithCTA` ignores.
- **`RangeBestAwards/awards-categories-heading.vue`:** an empty placeholder (empty script and template) registered as `awards-categories-heading`. Nothing to consolidate; it renders nothing today.
- **PageIntro overlap:** `design-system/PageIntro` (Fields 96/72/48px, left aligned) does not cover SectionTitle/SectionTitleH1 (Gibson `subtitle-text-1`, 72px → 48px), so a separate `SectionHeading` is justified.

## Site bugs found

- `Story/Breadcrumbs.vue` and `Story/components/Breadcrumbs.vue`: hard-coded `style="display: none"` hides breadcrumbs site-wide; crumbs without a URL link to `'#'`.
- `Listicles/components/SectionTitle.vue`: always renders an `<h3>` subtitle, even when empty (fake heading plus an extra 32px gap).
- `HomePage/components/TitleWithCTA/TitleH1WithCTA.vue`: CTA is a `<button>` containing an `<a>` (nested interactive elements).
- `HomePage/components/TitleWithCTA/TitleWithCTA.vue`: hard-coded fallback CTA ("View all Stories" → `/stories`); callers' `[&_h3]:…` utilities target an `h3` that never exists.
- `Story/components/StoryTitle.vue`: kicker is a `<label>` with no form control; `topTitle` defaults to `' '` and renders an empty label; prints a dangling `|` when there is no date.
- `TravelGuides/sections/RangeRecommendsQuoteSection.vue`: calls `provide` inside `onMounted` (no effect), so it shows placeholder data.
- `HomePage/Sections/QuoteSection.vue`: uses `mt-xl`, which is not a real token.
- `HomePage/components/QuoteComponent/QuoteComponent.vue`: its scoped `6rem !important` rule never matches v-html'd content; quote sources inject rich-text `<p>`s into a `<p>`.
- `StaticPageContent` forwards props to `SectionTitle` that it never declares.
- `Story/StoryTitleTemplate.vue` passes `:title`, `:text` and `:buttonText` to `TitleWithCTA`, which ignores them.
