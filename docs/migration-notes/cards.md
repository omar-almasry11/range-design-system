# Migration notes: cards

This family covers offer cards and the offer grid, Range Best Awards nominee/winner cards, the full-width featured article banner and the travel-guide featured partner slider. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file has been modified.

Every component compiles through Vite with the project's Tailwind/PostCSS config, so every `@apply` resolves. Story copy uses generic travel placeholders with no real names, and images reuse the Ecuador Cloudinary URLs already in the existing stories.

Tests:

```sh
npm test -- run src/components/__tests__/OfferCard.test.js
npm test -- run src/components/__tests__/AwardsEntryCard.test.js
npm test -- run src/components/__tests__/FeaturedArticleBanner.test.js
npm test -- run src/components/__tests__/FeaturedPartnerSlider.test.js
```

## OfferCard

### Files

- `design-system/OfferCard.vue`
- `design-system/OfferCard.stories.ts`
- `design-system/OfferCard.fixtures.ts` (shared with `OfferCardGrid`)
- `design-system/__tests__/OfferCard.test.js` (also covers `OfferCardGrid`)

### Replaces

- `OffersPage/components/OfferItem.vue`
- `RangeBestAwards/awards-offer-card.vue`

### Props / variants

- `variant: 'listing' | 'compact'`, default `listing`.
  - `listing` = OfferItem: natural-height image, `rounded-brd-xxs`, and the circular Exclusive seal hanging 42px below the image.
  - `compact` = awards card: fixed 238px `object-cover` image, `rounded-brd-sm`, the pill Exclusive badge, and an uppercase partner eyebrow.
- Item props (exported type `OfferCardItem`): `name`, `href`, `image?`, `imageAlt?`, `partner?`, `dateRange?` (HTML), `duration?` (pre-joined), `route?`, `ship?`, `destination?`, `summaryHtml?`, `ensembleExclusive?`.
- `headingLevel: 'h2' | 'h3' | 'h4'`, default `h3`.
- Composes `CloudinaryImage`, `PillBadge variant="ensemble-exclusive"` (positioned `absolute bottom-[12px] right-[12px]` by the card) and `BrandLogo mark="ensemble-exclusive-seal"`. It does not import from `OffersPage/`.

### Mapping from the old components

Both sources take a Contentful offer `item`.

| Prop                | Source                                                                         |
| ------------------- | ------------------------------------------------------------------------------ |
| `name`              | `item.name`                                                                    |
| `href`              | `` `/offers/${item.slug}` ``                                                   |
| `image`             | `item.cardImage` (OfferItem received this as its `img` prop)                   |
| `imageAlt`          | `item.cardImageAlt`                                                            |
| `partner`           | `item.partner.fields.name`                                                     |
| `dateRange`         | `item.dateRange`                                                               |
| `duration`          | ``item.duration ? `${item.duration} ${item.durationType}` : ''``               |
| `route`             | `item.route`                                                                   |
| `ship`              | OfferItem: `item.type === 'cruise' ? item.ship : ''`; awards card: `item.ship` |
| `destination`       | `item.destinations?.[0]?.fields.name`                                          |
| `summaryHtml`       | `documentToHtmlString(item.listingTitle)`                                      |
| `ensembleExclusive` | `item.ensembleExclusive`                                                       |
| `headingLevel`      | OfferItem used `h2`; the awards card used `h3`                                 |

### Differences from the current site

- **Date line-height.** OfferItem had `leading-none`, inherited from `subtitle-text-3`. Both variants now use the awards card's `leading-[1.4]`.
- OfferItem's class string `leading-normal;` had a stray semicolon, so the class never applied. The `heading-text-3` line-height was already normal, so this changes nothing visible.
- **Meta-row icons.** OfferItem drew lucide icons at `width=42px` (a 42×24 SVG) with `line-height:1.7rem` and no vertical centring. Both variants now use the awards card's 42px box with a 32px icon and `items-center`. Row spacing stays per variant: 24px for `listing` (each row was a top-level flex child) and 0 for `compact`.
- **Images.** The awards card used a raw `<img>`; both variants now use `CloudinaryImage` (`w=480`, `sizes="(min-width: 1024px) 30vw, 100vw"`). Alt text still falls back through `getImageAlt`, inside `CloudinaryImage`.
- The root element is `<article>` for both (OfferItem used a `<div>`).
- The image link now has `tabindex="-1"`, because it duplicates the heading link.
- OfferItem's dead code is dropped: the unused `date` computation and the never-rendered `.ensemble-exclusive-badge` rule.

### Caveats

- Partner-name case differs by variant: uppercase on `compact`, as authored on `listing`. Kept for fidelity, but probably drift; design should pick one.

## OfferCardGrid

### Files

- `design-system/OfferCardGrid.vue`
- `design-system/OfferCardGrid.stories.ts`
- Tests are in `design-system/__tests__/OfferCard.test.js`.

### Replaces

- The grid markup in `OffersPage/Sections/RelatedOffers.vue` and `OffersPage/Sections/OffersResultList.vue`.
- `RangeBestAwards/awards-partner-offers.vue`, the third copy of the same 1/3-column grid.

### Props / variants

- `offers: OfferCardItem[]`
- `variant`, passed to every card.
- `title?` (h2, `subtitle-text-1`), `subtitle?`
- `linkText` (default "View All Offers"), `linkUrl?`
- `cardHeadingLevel`, default `h3`.
- Renders nothing when `offers` is empty.
- The list is `ul > li` with `grid-cols-1 scr-1024:grid-cols-3 gap-sp-l` and `max-w-sp-scr-1440`.

### Mapping from the old components

- **RelatedOffers:**
  - `title` ← `componentData.title`, `subtitle` ← `componentData.subTitle`, `linkUrl` ← `componentData.linkUrl`. The label was hardcoded as "View All Offers", which is the default `linkText`.
  - `offers` ← `listingItems.map(toOfferCard)`.
- **OffersResultList:** cards only, with no header props. Keep `AdvicesAdviceHeader` and `PageFilters` outside. The caller does the Fisher-Yates shuffle before passing `offers`.
- **awards-partner-offers:** `variant="compact"`, `title` ← `componentData.title`, `linkText` / `linkUrl` ← `componentData.linkText` / `linkUrl`, `offers` ← `featuredOffers.map(toOfferCard)`.

### Differences from the current site

- **Header titles.** RelatedOffers used `subtitle-text-1`; the awards page used a near-identical inline scale (36px, then `scr-768:text-subtitle-1`). Both now use the global `subtitle-text-1`.
- RelatedOffers' header used `contents` and `pointer-events-none` with absolute positioning on mobile (leftovers from `TitleWithCTA type-a`). It is now a plain flex header: stacked on mobile, with the CTA hard right from 1024px.
- RelatedOffers' empty-subtitle placeholder (`v-if="subTitle || !isMobileBreakPoint"`) is dropped.

### Caveats

- Section padding and margins (`section-structure`, `mb-4rem`) stay with the page.

## AwardsEntryCard

### Files

- `design-system/AwardsEntryCard.vue`
- `design-system/AwardsEntryCard.stories.ts`
- `design-system/__tests__/AwardsEntryCard.test.js`

### Replaces

- `RangeBestAwards/awards-nominee-card.vue`
- `RangeBestAwards/awards-winner-card.vue`

DS `AwardList`, `AwardsCarousel` and `AwardYearSection` cover the press "Awards & Recognition" pattern. They do not cover these Range Best Awards partner cards, so there is no duplication.

### Props / variants

- `variant: 'nominee' | 'winner'`
- Item props: `title`, `image?`, `imageAlt?`, `description?` (plain text), `descriptionHtml?` (wins over `description`), `year?`, `category?`, `honourableMentions?`, `ctaHref?`.
- `ctaText?`: defaults to "Learn More" (secondary) for `nominee` and "Read Story" (primary, pinned to the bottom with `mt-auto`) for `winner`.
- `titleLabel`: default "Winner:"; `winner` only; empty hides it.
- `voteState: 'hidden' | 'open' | 'submitted'` (`nominee` only).
- Emits `vote` with no payload.
- `headingLevel`, default `h3`.

### Mapping from the old components

**Nominee** (`item` is a nomination entry):

| Prop                 | Source                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------- |
| `title`              | `fields.nominationTitle`                                                                    |
| `descriptionHtml`    | `renderRichTextWithTargets(fields.awardPartner.fields.summaryShortPitch)`                   |
| `image` / `imageAlt` | `awardPartner.fields.heroImageUrl` / `heroImageAlt`                                         |
| `ctaHref`            | `route('awards-partner', { slug })`                                                         |
| `voteState`          | `!votingOpen ? 'hidden' : voted ? 'submitted' : alreadyVotedInCategory ? 'hidden' : 'open'` |
| `@vote`              | `castVote(item.sys.id)` (the old card emitted the id itself)                                |

**Winner** (`AwardsWinnerCardItem`):

| Prop                                                    | Source                             |
| ------------------------------------------------------- | ---------------------------------- |
| `title`                                                 | `winnerName`                       |
| `description`, `year`, `category`, `honourableMentions` | 1:1                                |
| `image` / `imageAlt`                                    | 1:1                                |
| `ctaHref`                                               | `storyUrl`                         |
| `titleLabel`                                            | `showWinnerLabel ? 'Winner:' : ''` |

### Differences from the current site

- Raw Tailwind values became tokens: `gap-6` → `sp-ml`, `gap-2` → `sp-s`, `gap-3` → `sp-sm`, `gap-4` → `sp-m`, `p-6` → `sp-ml`, `scr-768:p-8` → `sp-l`, `rounded-xl` → `brd-sm`, `rounded-lg` → `brd-s`. `p-5` (20px) and `rounded-2xl` (16px) have no token, so they stay.
- Drift is kept per variant for fidelity: card radius (12px vs 16px), image radius (12px vs 8px), shadow (`0 4px 5px` vs `0 4px 10px`) and padding.
- The title is now a heading element (`h3`); both sources used `<p>`.
- Raw `<img>` → `CloudinaryImage` at 600×400 with responsive `sizes`.

### Caveats

- The winner eyebrow uses `/assets/awards/icon-sparkle.svg` from `public/`. Storybook has no `staticDirs`, so the icon does not load there.

## FeaturedArticleBanner

### Files

- `design-system/FeaturedArticleBanner.vue`
- `design-system/FeaturedArticleBanner.stories.ts`
- `design-system/__tests__/FeaturedArticleBanner.test.js`

### Replaces

- `HomePage/components/CallToActionWimage/FeaturedArticle.vue` (types a and b), along with `FeaturedArticleTypeA.css` and `FeaturedArticleTypeB.css`. Used by `HomePage/Sections/MagazineSection.vue` (type-a) and `AdviceSection.vue` (type-b).

This is kept separate from `CtaBanner` (an action banner with a CTA or modal under the copy) and `FeaturedStoryHero` (the homepage centre story, image above the copy). `FeaturedArticleBanner` is a whole-card link with an eyebrow and a 50/50 split, so it is not a near-duplicate of either.

### Props / variants

- `variant: 'magazine' | 'story'`
  - `magazine`: centred white copy, title at 32px then 64px from 1024px, an inverted `CtaButton`, image on the right with 3:2 from 1024px, opens in a new tab.
  - `story`: left-aligned primary copy, `heading-text-1` title, "By …" byline, no CTA, image on the left with 648:549 from 1024px.
- `href`: no href → renders nothing (same as the source).
- `target?`: defaults to `_blank` (magazine) / `_self` (story); `rel="noopener noreferrer"` on `_blank`.
- `eyebrow?`: defaults to "Latest Issue" / "Tips & Advice".
- `title` (HTML), `authors?: string[]`, `ctaText?`, `image`, `imageAlt`.
- `backgroundColor?`: defaults to #406941 / #E9D38D, the values `MagazineSection` and `AdviceSection` set.
- `headingLevel`, default `h2`.

### Mapping from the old components

**Magazine (type-a):**

| Prop                 | Source                          |
| -------------------- | ------------------------------- |
| `href`               | `componentData.linkUrl`         |
| `ctaText`            | `linkText`                      |
| `image` / `imageAlt` | `imageUrl` / `imageAlt`         |
| `title`              | `title`                         |
| `backgroundColor`    | `componentData.backgroundColor` |

`subTitle` was never displayed for type-a, so it is not a prop.

**Story (type-b),** with `story = componentData.featuredStories[0]`:

| Prop                 | Source                                            |
| -------------------- | ------------------------------------------------- |
| `href`               | `` `/stories/${story.slug}` ``                    |
| `title`              | `story.title`                                     |
| `image` / `imageAlt` | `cardImage` / `cardImageAlt`                      |
| `authors`            | `[author.fields.name, secondAuthor?.fields.name]` |

### Differences from the current site

- The source rendered the title three times (`display-text-4`, `display-text-5` and `heading-text-1`) and toggled them with CSS. It is now rendered once as a real heading with the equivalent responsive sizes; hover-underline parity is kept.
- The story byline was "A and B" with no "By". It is now "By A and B", matching every other story card on the site.
- The source's `inject('data')` coupling and its hard-coded "Range Magazine Volume 5" fallback copy are removed.
- The `CtaButton` inside the link now has `tabindex="-1"`.

### Caveats

- The CTA is still a `<button>` nested inside the `<a>`, as in the source. That nesting is invalid HTML; it is kept for visual and behavioural fidelity. A cleaner future option is a span-rendering mode on `CtaButton`.
- `MagazineSection`'s `max-height: 750px` clamp stays with the section.

## FeaturedPartnerSlider

### Files

- `design-system/FeaturedPartnerSlider.vue`
- `design-system/FeaturedPartnerSlider.stories.ts`
- `design-system/__tests__/FeaturedPartnerSlider.test.js` (Splide stubbed)

### Replaces

- `TravelGuides/components/FeaturedSlider/FeaturedSlider.vue` + `FeaturedSlideItem.vue`

### Props / variants

- `slides: FeaturedPartnerSlide[]`, each `{ title (HTML), href, image?, imageAlt?, descriptionHtml? }`.
- `label`: the kicker, such as "Hotel", "Experience" or "Cruise".
- `imagePosition: 'alternate' | 'right' | 'left'`, default `alternate` (reproduces the source's `:nth-child(2n)` flip within a stack).
- Splide options are unchanged: fade, no pagination, the custom `arrowPath`.
- The bottom rule is dropped on `:last-child`, as before.

### Mapping from the old components

`FeaturedSlidersSection` renders one slider per non-empty list:

- `label` ← `'Hotel'` / `'Experience'` / `'Cruise'`
- `slides` ← `featuredTravelGuides{Hotel,Experience,Cruise}Items.map(n => ({ title: n.fields.title, href: n.fields.linkUrl, image: n.fields.imageUrl, descriptionHtml: documentToHtmlString(n.fields.description) }))`

### Differences from the current site

- The "N of M" counter now shows on every slide. The source had `v-if="page<2"`, so only slide 1 ever showed it ("1 of 3"), which looks like a bug.
- The description is rendered from a prop. The source filled it in `onMounted`, so it was blank in SSR and prerender.
- The description wrapper is now a `div`, because rich-text `<p>` inside the source's `<p>` was invalid.
- Image and description links now have `tabindex="-1"`, so each slide has one tab stop. The image link also has `aria-hidden`.
- The `alt` text missing from the source is now passed through.
- The source's scoped `.splide__arrow` rules are dropped. Splide creates the arrows outside Vue's scope id, so those rules never matched. The live arrow position is Splide's default and is unchanged.

### Caveats

- The surrounding accent panel ("SPONSORED" kicker, `TitleWithCTA type-e`) stays in `FeaturedSlidersSection`. The Storybook decorator approximates it.

## Not consolidated

- **`HomePage/components/ArticleAnchor/ArticleAnchor.vue`:** the card pattern is largely covered. `StoryCardGrid` (grids family) already contains the AnchorsGrid square and list cards, and `FeaturedStories` has another copy, so no third story-card component was added. ArticleAnchor (the hero mosaic card) is the one story-card shape not yet in the DS. The cleanest follow-up is to extract one shared `StoryCard` that `FeaturedStories` and `StoryCardGrid` both use, with a `mosaic` variant:
  - 18 / 24 / 20 / 24px title steps
  - square image, or 16:9 from 1024px for the first/last card
  - `w=460`, `auto:good`
- **`AdvicePage/components/AdviceItems.vue`:** already covered by `ImageCard`, the landscape gradient-overlay tile. Differences: AdviceItems uses a CSS background-image with min-heights of 203 / 314px instead of an aspect ratio, a `heading-text-1` title, and nests a `.advice-item` inside a `.advice-item`. Map it as `{ title: fields.name, href: '/advices/' + fields.slug, image: fields.cardImage }`.
- **`FindAnAdvisorPage/components/AdvisorCard.vue`:** one-off. It is a single component already shared by AdvisorList and AdvisorsResultList, and no other person card exists (FindAnAdvisorBookWith only shares the grayscale avatar). Notes for a future migration: its destination badges should become `PillBadge variant="outline"`; see also Site bugs found.
- **`FindAnAdvisorPage/components/CertificationCard.vue`:** one-off with no structural sibling.
- **`FindAnAdvisorPage/components/TestimonialsCarousel.vue`:** one-off. It is the only Preline (`hs-carousel`) carousel and shares no shell with the Splide slider. FeaturedSlider is the only Splide user in the project, so a generic slider shell isn't justified.
- **`TravelGuides/sections/FeaturedSlidersSection.vue`:** section composition (panel plus `TitleWithCTA`). Its sliders are covered by `FeaturedPartnerSlider`.
- **`OffersPage/Sections/RelatedOffers.vue`, `OffersResultList.vue`:** covered by `OfferCardGrid` and `OfferCard`. Page header, filters and shuffle stay in the section.
- **`RangeBestAwards/awards-offer-card.vue`, `awards-nominee-card.vue`, `awards-winner-card.vue`:** consolidated, not skipped. Covered by `OfferCard` (`compact`) and `AwardsEntryCard`.
- **`HomePage/Sections/StoriesSection.vue`:** dead code. It is not in `MainComponentsMap`, contains lorem-ipsum refs, and uses `TitleWithCTA` without importing it.
- **`HomePage/Sections/TravelGuidesSection.vue`:** already uses `ImageCardGrid`.
- **`HomePage/Sections/MagazineSection.vue`, `AdviceSection.vue`, `ThemedBlockSection.vue`:** section compositions. Their cards map to `FeaturedArticleBanner` (magazine / story), `StoryCardGrid` (AnchorsGrid types b, c and d) and `TitleWithCTA` (another family). Every one of them, plus ArticleAnchor, renders the same image / uppercase category / title / "By A and B" card; see the ArticleAnchor note above.

## Site bugs found

- `FindAnAdvisorPage/components/AdvisorCard.vue`: the `Sports` and `Luxury` cases in the switch are missing `break`, so Sports also pushes the Luxury and Youth icons, and Luxury also pushes Youth.
- `TravelGuides/components/FeaturedSlider/FeaturedSlideItem.vue` / `FeaturedSlider.vue`: the "N of M" counter only renders on slide 1 (`v-if="page<2"`); the description is filled in `onMounted`, so it is blank in SSR/prerender; rich-text `<p>` is nested inside a `<p>`; image `alt` is not passed; the scoped `.splide__arrow` rules never match.
- `OffersPage/components/OfferItem.vue`: the class `leading-normal;` has a stray semicolon and never applies.
- `HomePage/components/CallToActionWimage/FeaturedArticle.vue`: renders a `<button>` inside an `<a>` (invalid nesting; retained in `FeaturedArticleBanner`).
