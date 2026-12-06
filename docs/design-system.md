# Design system consolidation — progress tracker

The site grew many near-copies of the same component (`CtaSection` v1–v4, three
`*HeroAnchor`s, four `RecommendationsAccordion`s, …). This effort replaces each
family with **one prop-driven component** in
[`src/components/`](../../src/components/),
with variants instead of copies.

This file is the running record of that work: what exists, what each component
replaces, what's been migrated, and what's still open. Update it in the same PR
whenever a component is added, a section is migrated, or old files are deleted.

Detailed per-family notes — prop-by-prop mapping from the old Contentful-driven
components, and every visual difference a migration will introduce — live in
[`migration-notes/`](migration-notes/). Read the relevant one before migrating a
section.

## Status legend

| Status      | Meaning                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------- |
| **Created** | Component, Storybook story and tests exist in `design-system/`. The site does not use it yet.       |
| **Adopted** | Site sections now render the DS component (via a thin Contentful adapter). Old files still present. |
| **Retired** | Old duplicate files deleted.                                                                        |

## Summary

| Date       | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-10-20 | First consolidation pass: **43 new components** added (design system goes from 24 to 67). All **Created**; no site file was changed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2026-10-20 | Added the missing `ClearAllSelected` story — every design-system component now has a Storybook story (67/67).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2026-10-21 | Added three homepage proposals with stories and focused tests: `AdvisorPlanningCallout`, `FeaturedOffersShowcase`, and `AdvisorMatchShowcase`. See [homepage proposals](homepage-proposals.md).                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-10-22 | Finalised the three homepage components (`AdvisorMatchShowcase` split into `AdvisorMatchCard`; 72 components and 72 stories, counting `SearchEmptyState` from RAN-759) and connected them to Contentful — see [homepage updates](../homepage-updates.md).                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-11-23 | Added `FeaturedTravelGuide` (`spotlight`, `compact`) with stories and tests. Extended `Book` with an `overlay` variant and `RuledPromoLink` with `imageRatio`; existing uses are unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 2026-11-24 | **RuledPromoLink adopted**: `listiclesListicleFeaturedStory` (story interlinks) and `NewsletterSignUpForm` now render it, as does `FeaturedTravelGuide` `compact`. `SignUpForContent` stays only for the dev-only `ListiclesTemplate`; `BetweenLinesDivider` still has other users.                                                                                                                                                                                                                                                                                                                                                      |
| 2026-11-25 | Added `ArrowLabel` (`sm`, `lg`): text plus an arrow that nudges when the link around it is hovered. `RuledPromoLink` (title row) and `FeaturedOffersShowcase` ("View this offer") now use it instead of their own copies. `AdvisorMatchCard` keeps its own for now, pending its redesign.                                                                                                                                                                                                                                                                                                                                                |
| 2026-11-25 | `ExclusiveAmenitiesCard`: a single amenity now shows as a sentence, and `dividers: false` drops the rules between list items. The hotel Exclusive + Get your Quote section moved to `Common/Sections/ExclusiveAmenitiesQuoteSection` and is now under the intro on cruise line and ship profiles too, fed by their new `exclusiveAmenities` field (`php artisan contentful:profile-exclusive-amenities`).                                                                                                                                                                                                                                |
| 2026-11-25 | `RuledPromoLink` gains an optional `eyebrow` and a `ctaText` variant: a plain title, ending in that text beside a smaller arrow ("View ship →", new `ArrowLabel` `md`) instead of the large arrow. New `RuledPromoList` stacks rows under an optional heading, sharing their rules. Ship pages show their cruise line (one row, "Cruise line" eyebrow, no heading) and cruise line pages their picked ships ("{Cruise line} ships") as these rows, in place of the `DirectoryCardPanel` grey panels; `DirectoryCardPanel` is kept but currently unused.                                                                                  |
| 2026-11-26 | `FeaturedTravelGuide` `spotlight` now shows the guide as a portrait `ImageCard`, matching the travel guide grids, instead of an `overlay` Book; its `bookEyebrow` prop is gone. `Book` and its `overlay` variant are unchanged.                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-11-27 | `AdvisorMatchShowcase` loads only the current slide's images and its neighbours' (`AdvisorMatchCard` `deferImages`), and pauses autoplay while offscreen, so more picked advisors don't mean more images up front. With advisors picked, its button opens `/advisors?advisors=…` showing just them. `DirectoryFilters` gains `dropOnChange`: query params to drop when a filter changes.                                                                                                                                                                                                                                                 |
| 2026-11-30 | `ImageCard` gains an optional `eyebrow`: a small uppercase line in the top fifth, above the centred title. `FeaturedTravelGuide` `spotlight` sets it to "Travel Guide"; other cards are unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2026-12-01 | **Brand tokens from Figma** in `src/css/tokens.css` (see [tokens](tokens.md)): one `type-*` utility per Figma text style, its size fluid (`clamp()`) from the Figma mobile size at 393px to the desktop size at 1440px, page layout tokens (`page-container`, `px-gutter`, `py-section`, `gap-section-header`), `max-w-content` / `inset` / `article`, `rounded-brd-xs` / `round`, `shadow-card`. `neutral-300` corrected to Figma's `#e0e0e0`. New Storybook page **Foundations › Tokens**. Existing classes are unchanged. Local screenshot tests for every story and 26 pages: `npm run visual` (see `tests/visual/README.md`). |

## How the new components are built

- Plain props, **not** the Contentful `data` / `content` wrapper. Mapping Contentful → props
  stays in each section component (it becomes a thin adapter on migration).
- A `variant` string union instead of piles of booleans; slots where the content
  genuinely varies.
- Each variant reproduces the markup, Tailwind tokens and breakpoints of the
  component(s) it replaces. Where copies had drifted apart by accident, the most
  correct one won — those differences are listed in the migration notes, so
  reviewers know what will visibly change.
- Every component has a `*.stories.ts` (Storybook, `npm run storybook`) and a test in
  `design-system/__tests__/` (`npm test -- run src/components`).
  Run tests through `npm test` — it passes `--dom`; a bare `npx vitest` has no DOM.

## Storybook catalogue

Storybook (`npm run storybook`) is organised by what a component is for, not by folder, the same
way as the Ensemble Member Portal's Storybook, and wears the Range brand.

- **Title = `<Category>/<ComponentName>`**, with the component's file name as the last part
  (`Layout/SectionHeading`). A component that belongs to one area of the site adds the area:
  `Features/<Area>/<ComponentName>` (`Features/Awards/AwardsCarousel`).
- **Categories**, in sidebar order: Getting Started (written pages: `Introduction`,
  `Design tokens`, `Using tokens in code`, plus `Component index`) · Foundations (`Color/Palette`,
  `Color/Applying color`, `Typography/Typefaces`, `Typography/Type styles`, `Spacing`, `Layout`,
  `Shape & elevation`, `Motion`, `Logos`) · Action · Container · Content · Feedback & Status · Form Controls ·
  Forms · Hero & Opener · Layout · Media · Navigation · Overlay · Features (Awards, Homepage,
  Hotels, Offers, Partners, Stories, Travel Guides). The order is `options.storySort` in
  `.storybook/preview.ts`. Hero & Opener and Media are Range's own; the rest are the portal's
  names. The portal's Table & List and Patterns have nothing in them here yet.
- **Component index reads the files.** `foundations/componentIndex.ts` builds the list from the
  story files (category, number of stories) and the test folder; nothing in it is kept by hand.
- **Enforced** by `design-system/foundations/__tests__/catalogue.test.ts`: a title outside the
  categories, or not ending in the component's name, fails.
- **Foundations read the token file.** `foundations/tokens.ts` takes every value from
  `src/css/tokens.css` and adds what each token is for; `__tests__/tokens.test.ts` fails if
  a token is added, renamed or removed without the pages keeping up.
- **Foundations pages share one table.** `foundations/docs/TokenTable.vue` lists a sample, the
  token, its CSS variable, the class, the value and the use; `CopyToken.vue` copies any of them
  on click. A palette or scale page lists every token; an "applying" page groups tokens by the
  job they do. The pages describe the system as it is: where a value came from, and what is
  still to be decided with design, is recorded in `tokens.md` and `refactor-issues.md`, not in
  Storybook.
- **Look.** `.storybook/theme.ts` themes the sidebar, toolbar and docs pages (logo and tab icon in
  `.storybook/assets`); `SIDEBAR` in that file switches the sidebar between charcoal and cream,
  applied in `.storybook/manager.ts`. The written pages and the Foundations pages share the `--docs-*` values
  and the `ds-*` blocks in `.storybook/preview.css`. Those are for documentation only, never for
  a component. `theme.ts` copies a few colours because Storybook's own UI cannot read
  `tokens.css`.
- **Screenshots.** The visual tests name each screenshot after its story id, which comes from the
  title. After moving a story, record new ones: `npm run visual:update`.

## Standing alone

This repository is the library on its own, extracted from the Range Travel site.

- **Its stylesheet** is [`src/css/design-system.css`](../src/css/design-system.css): Tailwind, the
  tokens (`tokens.css`) and a short base file
  ([`design-system-base.css`](../src/css/design-system-base.css): the keyboard focus ring and the
  pointer cursor on buttons).
- **A component carries what it needs.** It does not rely on a host's element rules (heading
  fonts, button and input looks, link underlines) or on the `@tailwindcss/forms` plugin. On the
  site, 674 screenshots were compared between the site-styled and library-only Storybooks, with no
  differences and no hover differences.
- **Images do not depend on a CDN.** Components draw with
  [`BaseImage.vue`](../src/components/BaseImage.vue), which only knows how to be a good `<img>`.
  Resizing belongs to the host: it provides a loader (`IMAGE_LOADER`, in
  `src/components/image.ts`). With no loader, as in Storybook, the file is loaded as it is.
- **The stories carry their own pictures**, in `src/components/stories/photos`, served by
  Storybook at `ds-photos`.
- **Internal helpers** the components use (the icon set, two composables, search and accordion
  utilities, the Pinia stores, three small components) live in [`src/internal`](../src/internal).

## Component list

"Replaces" paths are relative to `resources/js/components/` in the Range site's codebase. Grouped by kind of
component; for where each sits in Storybook, see the catalogue above.

### Heroes and openers

| Component             | Variants                                 | Replaces                                                                                                                                                                                                                                                           | Status  |
| --------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| **ListingPageHero**   | `offset`: `none` `sm` `md` `lg`; `bleed` | Hero section + `*HeroAnchor` of StoryCategory, NewStoryCategory, HotelDirectory, CruiseLineDirectory, ShipProfileDirectory; `MagazinesHeroSection`, `MagazinesListHeroSection`. Also the right base for the advice / advisor listing openers (see open decisions). | Created |
| **FeaturedStoryHero** | `split` `wide`                           | `HomePage/components/HeroAnchor/HeroAnchor.vue` (type-a / type-b) + its CSS                                                                                                                                                                                        | Created |
| **TravelGuideOpener** | —                                        | `TravelGuides/sections/TravelGuidesHeroSection.vue`, `TravelGuidesHeroAnchor.vue`                                                                                                                                                                                  | Created |
| **DetailHero**        | `compact` `spacious`                     | Ship profile and cruise line hero sections + their `*HeroAnchor`s                                                                                                                                                                                                  | Created |
| **HeroExcerpt**       | `standard` `lead`                        | The four `ArticleExcerpt.vue` copies (Hotel, Ship, CruiseLine, TravelGuides) and the hotel hero's inline description                                                                                                                                               | Created |
| **ArticleOpener**     | `story` `listicle` `offer`               | `StoriesStoryOpener`, `listiclesListicleStoryOpener`, `OffersOfferDetailOpener`                                                                                                                                                                                    | Created |
| **ProfileBio**        | `author` `advisor` `insider`             | `AuthorOpener`, `AuthorDetails`, `AuthorBio`, `FindAnAdvisorDetailOpenerBio`, `StoriesStoryInsiderBio`                                                                                                                                                             | Created |

### Editorial

| Component                | Variants                                          | Replaces                                                                                                                              | Status  |
| ------------------------ | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| **SectionHeading**       | `headingLevel` h1–h3                              | `Listicles/components/SectionTitle.vue`, `SectionTitleH1.vue`                                                                         | Created |
| **SectionHeaderWithCta** | `split` `stacked` `plain` `compact`; headingLevel | `HomePage/components/TitleWithCTA/TitleWithCTA.vue`, `TitleH1WithCTA.vue`                                                             | Created |
| **EditorialTitle**       | `story` `offer`                                   | `Story/components/StoryTitle.vue`, `OffersPage/components/OffersOpenerTitle.vue`                                                      | Created |
| **EditorialQuote**       | `statement` `pull` `inline`                       | `QuoteComponent`, `QuoteFullPageA`, `StoryQuote`; presentation of `QuoteSection`, `RangeRecommendsQuoteSection`, `InPageContentBreak` | Created |
| **BreadcrumbTrail**      | `mobile`: `hide` `collapse`                       | `Story/Breadcrumbs.vue`, `Story/components/Breadcrumbs.vue` (see site bugs: breadcrumbs are currently hidden everywhere)              | Created |

### Listings and cards

| Component                  | Variants                                                              | Replaces                                                                                                                                  | Status  |
| -------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| **StoryCardGrid**          | `square` `list`; `columns`                                            | `AnchorsGrid.vue` (types b, c, d, f, i, k), `AnchorsGridShipProfile.vue`, `NewStorisAnchorsGrid.vue` + the 9 `AnchorsGridType*.css` files | Created |
| **DirectoryCard**          | optional rating / eyebrow / location / details                        | The card inside the three directory anchor grids below                                                                                    | Created |
| **DirectoryCardGrid**      | `initialCount`, `increment` (client "Show more")                      | `CruiseLineDirectoryAnchorGrid`, `HotelDirecotryAnchorGrid`, `ShipProfileDirectoryAnchorGrid` + their CSS                                 | Created |
| **OfferCard**              | `listing` `compact`                                                   | `OffersPage/components/OfferItem.vue`, `RangeBestAwards/awards-offer-card.vue`                                                            | Created |
| **OfferCardGrid**          | 1/3-column grid with optional header + CTA                            | Grid markup in `RelatedOffers.vue`, `OffersResultList.vue`, `RangeBestAwards/awards-partner-offers.vue`                                   | Created |
| **FeaturedOffersShowcase** | Fade slider of featured offers (Splide), arrows, counter, no autoplay | New homepage Offers section after Travel Guides (offers picked on each section entry in Contentful)                                       | Created |
| **AwardsEntryCard**        | `nominee` `winner`; `voteState`                                       | `RangeBestAwards/awards-nominee-card.vue`, `awards-winner-card.vue`                                                                       | Created |
| **FeaturedArticleBanner**  | `magazine` `story`                                                    | `HomePage/components/CallToActionWimage/FeaturedArticle.vue` (types a / b) + its CSS                                                      | Created |
| **FeaturedPartnerSlider**  | —                                                                     | `TravelGuides/components/FeaturedSlider/FeaturedSlider.vue`, `FeaturedSlideItem.vue`                                                      | Created |

### Content blocks

| Component                    | Variants                                                                             | Replaces                                                                                                                                                                                                     | Status  |
| ---------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| **RecommendationsAccordion** | heading levels configurable                                                          | The 4 `RecommendationsAccordion.vue` copies (Hotel, Ship, CruiseLine, TravelGuides) + the "Highlights" heading in the 3 detail `*RecommendationsSection`s                                                    | Created |
| **IconFactGrid**             | `wrap` `fluid` `fixed` `offer`                                                       | TravelGuides `FactsIconGrid` + `FactItem`; Ship and CruiseLine `AtAGlanceIconGrid` + `AtAGlanceItem`; fact lists in `OffersOfferDetailCruiseFacts` / `OffersOfferDetailsHotelFacts`                          | Created |
| **AmenityShowcase**          | `split` `stacked`                                                                    | `OffersOfferDetailSingleAmenity`, `OffersOfferDetailTwoVerticalAmenities` (both currently render hard-coded lorem ipsum)                                                                                     | Created |
| **RuledPromoLink**           | Large arrow (default) or `ctaText` "View … →"; optional `eyebrow`; 164×164 thumbnail | `Story/components/SignUpForContent.vue`, `Story/Sections/NewsletterSignUpForm.vue`, `listiclesListicleFeaturedStory`                                                                                         | Adopted |
| **RuledPromoList**           | Optional heading; `ctaText` for every row                                            | New: stacked RuledPromoLink rows sharing their rules. Cruise line profiles ("{Cruise line} ships") and ship profiles (one row, no heading).                                                                  | Adopted |
| **ArrowLabel**               | `sm` `md` `lg`; `as` span/h2/h3                                                      | The text + arrow + hover nudge repeated in `RuledPromoLink` and `FeaturedOffersShowcase`. Not a link itself: it sits inside the card or row that is.                                                         | Adopted |
| **ExclusiveAmenitiesCard**   | List with rules, `dividers: false`, single-item sentence                             | Green Ensemble Exclusive card beside the Get your Quote form on hotel, cruise line and ship profiles (`Common/Sections/ExclusiveAmenitiesQuoteSection`).                                                     | Adopted |
| **FeaturedTravelGuide**      | `spotlight` `compact`                                                                | New: one featured guide. `spotlight` is a black band with a portrait `ImageCard` (as on the travel guide grids) and two standard CtaButtons; `compact` renders RuledPromoLink. Intended for the hotels page. | Created |

### Media

| Component           | Variants                         | Replaces                                                                                                                                                                             | Status  |
| ------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| **VideoEmbed**      | `framed` `responsive` `facade`   | `Common/DisplayVideo.vue`, `RangeBestAwards/awards-video-player.vue`, the iframe in `StoriesStoryDetailVideoBlock`                                                                   | Created |
| **VideoBlock**      | `story` `inset`                  | `StoriesStoryDetailVideoBlock`, `OffersOfferDetailVideoBlock`, `HotelDetailsSuplementaryVideoSection`                                                                                | Created |
| **MediaPair**       | image or video per side          | `Story/components/StoryImages.vue` (and through it `StoriesStoryTwoVerticalsImages`)                                                                                                 | Created |
| **EditorialFigure** | `wide` `narrow` `square` `inset` | Width/crop wrappers in `StoriesStoryFullWidthImage`, `StoriesStoryFullWidthSquareImage`, `StoriesStoryTextAlignedImage`, `listiclesListicleFullWidthImage`, `OffersOfferDetailImage` | Created |

### CTAs, forms and ads

| Component                  | Variants                                                                    | Replaces                                                                                                                                                                              | Status  |
| -------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| **CtaBanner**              | `image` `panel` `bar`                                                       | `CallToActionWimage` v1/v2/v3, the panel in `CtaSectionv3`/`v4`, `RangeBestAwards/awards-vote-banner.vue`. `CtaSection`, `CtaSectionv2`, `RangeRecommendsCTAsection` become adapters. | Created |
| **AdvisorPlanningCallout** | Rotating phrase with pause and reduced-motion support                       | Replaces the dark homepage mission-statement band                                                                                                                                     | Created |
| **AdvisorMatchShowcase**   | `dark` `light`; fade slider of featured advisors (Splide), prev/next, pause | Replaces the homepage advisor call-to-action                                                                                                                                          | Created |
| **AdvisorMatchCard**       | advisor or image-only; `imageFocus` `top` `center` `bottom`                 | The card inside `AdvisorMatchShowcase`                                                                                                                                                | Created |
| **CtaModalForm**           | `solid` `arrow` `large`; `headerStyle`; `size`; `loadOn`                    | `CallToActionModalForm` v1/v2/v3/v4, `AdvisorCallToActionModalForm`                                                                                                                   | Created |
| **HubspotFormEmbed**       | skins `quote` `contact` `labelled` `none`                                   | HubSpot loading code + field CSS duplicated in both `GetYourQuoteForm`s, `ContactUsPage`, `CTANewsletter`, `SignUpContainer`, `awards-nomination-form`                                | Created |
| **FormPanel**              | `quote` `panel` `section`                                                   | Frames of both `GetYourQuoteForm`s (byte-identical), the Contact Us and newsletter boxes, the awards nomination shell, `ContactFormSection`'s card                                    | Created |
| **FormPageLayout**         | `split` `stacked`                                                           | Page layouts of `StaticPages/ContactUsPage.vue`, `Newsletter/CTANewsletter.vue` (and `CTAPageStatic`)                                                                                 | Created |
| **NewsletterSignup**       | `footer` `inline`                                                           | `AppFooter/SignUpContainer.vue`, `Common/Forms/Inputs/TextFieldInputDummy.vue`                                                                                                        | Created |
| **FormTextField**          | `default` `inverted`; optional inline button                                | `Common/Forms/Inputs/TextFieldInput.vue`, `TextInput.vue`, `InputLabel.vue`, `InputError.vue`                                                                                         | Created |
| **FormCheckbox**           | boolean or array (group) model                                              | `Common/Forms/Inputs/CheckboxInput.vue`, `Checkbox.vue`                                                                                                                               | Created |
| **FormSelect**             | —                                                                           | `Buttons/RedirectDropdown.vue`, `PrelineInput/BasicDropDown.vue`                                                                                                                      | Created |
| **AdSlot**                 | `kind`: image / vimeo / youtube / video; `banner` `feature`                 | `AdPlaceholder.vue`, `InPageAd.vue`; `AdSectionA` / `AdSectionB` become adapters                                                                                                      | Created |

### Brand, badges and buttons

| Component             | Variants                                                                       | Replaces                                                                                                                                                 | Status  |
| --------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| **BrandLogo**         | `mark`: `range` `by-ensemble` `ensemble` `ensemble-exclusive-seal`; `inverted` | `RangeInvertedLogo`, `ByEnsembleLogo`, `EnsembleSignText`, `EnsembleExclusiveCircularLogo`, the SVG inside `RangeHeaderLogo`. SVG paths copied verbatim. | Created |
| **PillBadge**         | `outline` `ensemble-exclusive`                                                 | `Common/Sections/Filters/Components/LabelBadge.vue`, `OffersPage/components/EnsembleExclusiveBadge.vue`                                                  | Created |
| **IconCircleButton**  | `inverted`; link or button                                                     | The 48px round icon button spread across global `.button-icon-1/2` CSS, `SocialIcons`, `AuthorDetails`, the advisor bio                                  | Created |
| **SocialFollowLinks** | `inverted`; `spacing`                                                          | `Common/SocialIcons.vue`, the social half of `AppFooter/LogosAndSocial.vue`, the social buttons in `AuthorDetails`                                       | Created |

## Already covered by an existing DS component

These site files need no new component. Migrate them onto the component named.

| Site file(s)                                                                                                              | Use                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `HotelDetailsHeroAnchor`, HotelDetails `ImagesCarousel`                                                                   | `ImageGallery` (already in use)                                                      |
| `HotelDetailsHeroSection`                                                                                                 | Already built from `DetailPageHeader` + `ShareBar`; description → `HeroExcerpt lead` |
| `HotelDetailsAtAGlanceSection`, `HotelDetailsDidYouKnowSection`, `OffersOfferTermsAndConditions`, `OffersOfferDetailCopy` | Already on `AtAGlance`, `DidYouKnow`, `Accordion`, `ProseBlock`                      |
| `TextBlock`, `StoriesStoryMain`, `listiclesListicleMainCopy`, `OffersOfferDetailCopyBlock`                                | `ProseBlock` (small gaps — see open decisions)                                       |
| `Common/DisplayPicture.vue`                                                                                               | `FigureBlock`                                                                        |
| `AdviceItems`, `DestinationsGridSection`, `TravelGuidesListGrid`, old `StoryCategoryListGrid`, magazines list grids       | `ImageCard` / `ImageCardGrid`                                                        |
| `AnchorsGrid` types a, g, j                                                                                               | `FeaturedStories`                                                                    |
| `AdvicesAdviceHeader`, `FindAnAdvisorOpener`, `AdviceListOpener`, `AdvicesAdviceFeaturedHeroStory`                        | `ListingPageHero` (spacing differs — see open decisions)                             |
| `RangeBestAwards/awards-share.vue`                                                                                        | `ShareBar`                                                                           |
| Pill buttons in `StyleGuide/ButtonsStyleGuide.vue`                                                                        | `CtaButton` `secondary` / `secondary inverted`                                       |
| `Common/Sections/Filters/Components/StarsRating.vue`                                                                      | `StarRating`, once it gets `size` and `animated` props                               |
| `CTAPage/CTAPageStatic.vue`                                                                                               | `FormPageLayout` + `HubspotFormEmbed`                                                |

## Not consolidated (yet)

| Site file(s)                                                                                                                                                                   | Why                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `FindAnAdvisorPage/components/AdvisorCard`, `CertificationCard`, `TestimonialsCarousel`, `FindAnAdvisorBioDescription`                                                         | One-offs today; candidates for a future "advisor profile" family                          |
| `HomePage/components/ArticleAnchor/ArticleAnchor.vue`                                                                                                                          | Needs a shared `StoryCard` extracted from `FeaturedStories` + `StoryCardGrid` (follow-up) |
| `Story/components/BetweenLinesDivider.vue`                                                                                                                                     | Single source — worth moving into the DS as-is with typed props                           |
| `Magazines/components/MagazinesGrid`, `InstagramPhotoFeed`, `awards-winner-badge`, `awards-state-band`, `awards-popup`, `awards-share-icon`, `HotelDetailsGetYourQuoteSection` | One-offs, no duplicate to merge                                                           |
| `awards-vote-popup`, voting / payment logic in `awards-nomination-form`                                                                                                        | Business logic, not presentation                                                          |
| Section wrappers (`*GridSection`, `*ListGrid`, `HeroSection`, `InnerHeroSection`, `CtaSection*`, `AdSection*`)                                                                 | Thin Contentful adapters — they stay and get pointed at the DS components on migration    |

## Legacy code removed

On `design-system-refactor` (2026-12-05) the legacy components that no page can reach were
deleted: 138 components with their stylesheets, static data and tests (183 files).

- **How it was decided.** `MainComponentsMap.ts` held 46 section keys outside the design system.
  A read-only query of Contentful's delivery API, on `dev-v2` and `master`, showed which have
  published entries and which published pages link to them; the PHP controllers were searched for
  keys set in code.
- **Removed:** the 23 dev-only page templates (`dev-only-*`, `*-template-dev-only`, `juan-*`,
  the in-site style guide, `header-dev`, `footer-dev`, `footer-template-dev`): 11 had no entry, 12
  had one entry that no published page links to. And the 7 old Find an Advisor sections
  (`advisor-result-list`, `find-an-advisor-*`): no entries, no code; the advisor pages render
  `advisors-result-list` and `advisor-details` from the design system.
- **Kept:** `NavBar` and `Footer`; the 12 Range Best Awards keys, including four with no published
  page yet (`awards-static`, `awards-nominations`, `awards-winners-list`, `awards-winner-badge`),
  which belong to a later phase of the awards.
- **Then** every file no longer reachable from `app.js`, `Pages/` or the design system was deleted.
  49 components remain outside the design system (the icon set aside): header, footer, search,
  the awards sections, and five the library still imports (see "Standing alone").
- **Not touched:** Contentful. The 12 orphan dev-only entries are still there; a key with no
  component renders nothing. Archive them when convenient.
- **Found on the way, also on `main`:** `newsletter-signup-form` (two entries linked from the home
  page) and `in-page-content-break-2` (one story) have no component, so they render nothing.

## Site bugs found along the way

Found while reading the old components. **Not fixed** — the site was left untouched.
Most disappear automatically when the section migrates to the DS component.

- **Breadcrumbs are invisible site-wide.** Both `Breadcrumbs.vue` components hard-code
  `display: none`, so ~20 page types reserve space for crumbs that never show. Filling a
  `breadcrumbs` slot / using `BreadcrumbTrail` will make them appear — decide first.
- **CTA modals collide.** All `CallToActionModalForm*` copies use the same overlay and form
  ids, so with several CTAs on a page every button opens the first modal. Their styles are
  also unscoped and leak into HubSpot forms site-wide. (Fixed in `CtaModalForm`.)
- `AdSectionB` is rendered with no data in 14 templates, and the ad component crashes when that happens.
- `CtaSectionv4` imports `useUIstore` from a path that doesn't exist and uses an undeclared variable.
- The Ensemble Exclusive wordmark in the Hotel / Ship / CruiseLine recommendations accordions draws its second "E" on top of the first (TravelGuides' copy is correct).
- `design-system/Accordion.vue` builds element ids from a list of ten words — an 11th panel gets a broken id.
- `Story/components/StoryImages.vue` checks `imageUrl` instead of `imageUrl2` before showing the second image.
- `StoryCategoryHeroSection` checks an undefined variable, so an empty subtitle `<p>` always renders.
- All five `*HeroAnchor.css` files target a class the templates don't use; two import a CSS file that doesn't exist.
- `Common/SocialIcons.vue` crashes when `'x'` is requested; its `'link'` placeholder points at google.com.
- `AdvisorCard` is missing a `break` in its specialties `switch`.
- `/advice` has no `<h1>` (its title renders through `SectionTitle` as an `<h2>`).
- `Common/Sections/Filters/Components/StarsRating.vue` logs a Vue warning (`:key="half"`).
- `RangeRecommendsQuoteSection` hard-codes a real person's name as the quote attribution.
- Pre-existing failing tests on `dev`: `AppHeader/__tests__/Header.test.js` (3), `Search/__tests__/HeaderSearch.test.js` (1), `Story/components/__tests__/StoryTitle.test.js` (3).

## Open decisions

Each needs a design or product call before (or during) migration.

1. **Listing opener spacing.** `ListingPageHero` matches the directory and story-theme
   openers. The advice / advisor openers each use a different top offset (114px, 178px),
   a 32px title-to-standfirst gap (vs 8px) and different bottom margins. Converge on one
   spacing, or add presets?
2. **Do breadcrumbs ship?** See site bugs.
3. **Title scales.** `EditorialTitle` keeps the story (48px mobile) and offer (64px mobile)
   sizes separate because the sources differ; `PageIntro` and `ListingPageHero` also use
   different type scales. Unify?
4. **Changes that need an edit to an existing DS component** (deliberately not done in
   this pass, which only added files):
   - `StarRating`: add `size` and `animated` props → retires `StarsRating`.
   - `ProseBlock`: 64px title gap on story pages, `h3` heading option, list bullets.
   - `FigureBlock`: render captions as HTML (Contentful captions carry `<i>` / entities) and
     accept `sizes` / `width` so half-width slots don't download oversized images.
   - `FeaturedStories`: render titles as HTML.
   - `Accordion`: generate ids without the ten-word limit.
5. **Shared `StoryCard`.** Extract one card from `FeaturedStories` + `StoryCardGrid`
   (with a mosaic variant) so `ArticleAnchor` can migrate.
6. **Story opener image.** `ArticleOpener` still renders its lead image through
   `Common/DisplayPicture`, while `EditorialFigure` (on `FigureBlock`) replaces the same
   `StoriesStoryFullWidthImage` wrapper elsewhere. Switch `ArticleOpener` to
   `EditorialFigure` once the `FigureBlock` caption question (4) is settled.
7. **`AdvicesAdviceFeaturedHeroStory`** nests the story-category hero anchor
   (`ListingPageHero offset="none"`) but its section needs a 178px desktop offset — part of
   decision 1.
8. **DS → site imports.** `DirectoryCard` imports `Common/Sections/Filters/Components/StarsRating.vue`
   and `ProfileBio` imports `Story/components/BetweenLinesDivider.vue`. Both are slated to move
   into the DS (`StarRating` sizes, `BetweenLinesDivider`); repoint these imports when they do,
   before deleting the old files. (Imports of `Common/CloudinaryImage` and
   `Common/DynamicIcon` are the established pattern and fine.)

## Notes for working with these components

- **Storybook and HubSpot:** `CtaModalForm` and `CtaBanner` stories load the live HubSpot
  form (portal `45008460`) when the modal opens. Only submit test data from Storybook.
  `HubspotFormEmbed` stories use static fixture markup and never load a live form.
- **Composition:** several components build on each other — e.g. `ArticleOpener` uses
  `EditorialTitle`, `ImageGallery` and `ShareBar`; `CtaModalForm` uses `HubspotFormEmbed`;
  `OfferCard` uses `PillBadge` and `BrandLogo`; `ProfileBio` uses `SocialFollowLinks`.
  Change shared APIs with care.
- **Migrating a section:** keep the Contentful section component, have it map
  `data.componentData` onto the DS component's props (the mapping is in
  `migration-notes/`), check it against the live page, then mark the row **Adopted** here.
  Delete the old duplicates once nothing imports them and mark it **Retired**.
