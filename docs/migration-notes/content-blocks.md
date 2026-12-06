# Migration notes: content blocks

This family covers the "Highlights" recommendations accordion used on hotel, ship, cruise-line and travel-guide pages, the icon fact grids (fast facts / at a glance / offer facts) and the offer amenity showcase. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file or site import has been modified. Story copy is generic travel placeholder text.

Tests:

```sh
npm test -- run src/components/__tests__/RecommendationsAccordion.test.js
npm test -- run src/components/__tests__/IconFactGrid.test.js
npm test -- run src/components/__tests__/AmenityShowcase.test.js
```

## RecommendationsAccordion

### Files

- `design-system/RecommendationsAccordion.vue`
- `design-system/RecommendationsAccordion.stories.ts` (`Components/Accordion/Recommendations Accordion`)
- `design-system/__tests__/RecommendationsAccordion.test.js` (4 tests)

Composes `design-system/Accordion.vue` (default variant, unchanged) and `Common/DynamicIcon`.

### Replaces

- `HotelDetails/Components/RecommendationsAccordion/RecommendationsAccordion.vue`
- `ShipProfileDetails/Components/RecommendationsAccordion/RecommendationsAccordion.vue`
- `CruiseLineDetails/Components/RecommendationsAccordion/RecommendationsAccordion.vue`
- `TravelGuides/components/RecommendationsAccordion/RecommendationsAccordion.vue`
- The heading part of `HotelDetails/Sections/HotelDetailsRecommendationsSection.vue`, `ShipProfileDetails/Sections/ShipProfileDetailsRecommendationsSection.vue` and `CruiseLineDetails/Sections/CruiseLineDetailsRecommendationsSection.vue` (the "Highlights" title and the 32px gap).
- `TravelGuides/components/RecommendationsAccordion/RecommendationsAccordionBox.vue`: only its group-building logic; its section frame stays with the caller.
- The four identical `*/RecommendationsAccordion/SectionsStructure.css` files are section-frame CSS and are not needed by the component.

### Props / variants

- `groups: RecommendationGroup[]`: one accordion panel per group, shaped `{ title, icon, entries: RecommendationEntry[], note? }`.
- `RecommendationEntry` = `{ id?, title, description? (HTML), ensembleExclusive?, tags?: RecommendationTag[] }`.
- `RecommendationTag` = `{ icon, label? }`. When `label` is omitted the chip shows the icon only.
- `title?`: optional section heading (e.g. "Highlights"), classes `main-title subtitle-text-1`.
- `titleLevel: 'h2' | 'h3'`, default `h2`.
- `headingLevel: 'h2' | 'h3'`, default `h2`: passed through to the Accordion panel headings.
- `entryHeadingLevel: 'h3' | 'h4'`, default `h4`.
- Exported types: `RecommendationGroup`, `RecommendationEntry`, `RecommendationTag`.

### Mapping from the old components

**Hotel:**

- `groups`: the existing group/order logic. Group `componentData.hotelCruiseLineShipProfileHighlights` by `fields.type`, sort by `ACCORDION_SECTION_ORDER`, map through `getAccordionIconAndTitle`.
- Each entry: `title: fields.title`, `description: renderRichTextWithTargets(fields.description)`, `ensembleExclusive: fields.ensembleExclusive`.
- `tags`: `getOrderedIcons(type, getIconsForType(fields)).map(icon => ({ icon, label: formatIconText(getIconText(icon, fields)) }))`.
- Props: `title="Highlights"`, `headingLevel="h3"`, `entryHeadingLevel="h4"`.

**Ship / Cruise line:**

- One group per highlight item, `[icon, title] = getAccordionIconAndTitle(fields.type)` (each page keeps its own type map), and a single entry per group.
- `tags` come from `fields.icons` (Restaurants/Bars) or `fields.experiencesIcons` (Experiences), with no label. The sources rendered an empty label `<div>`, so the chips were already icon-only.
- Props: `title="Highlights"`, `titleLevel` `h3` (ship) / `h2` (cruise). Keep `headingLevel` at the default `h2`, because these sources never passed `heading-level`.

**Travel guide (`RecommendationsAccordionBox`):**

- The five "Best X" groups become `{ title, icon: iconName, entries: componentData.bestX.map(...), note: componentData.bestXRecommendation }`.
- `description: documentToHtmlString(fields.description)`.
- Tag labels: `getIconText(...)`, unformatted, falling back to the raw icon key.
- Props: `entryHeadingLevel="h3"`, `headingLevel` `h2`.

### Differences from the current site

- **Ensemble Exclusive wordmark fixed.** The Hotel, Ship and Cruise copies of the inline SVG draw the second "E" (of "Exclusive") at x≈33–41, on top of the first E, so the rendered wordmark is missing that letter. The TravelGuides copy is correct (x≈117.8–125.6) and is the one used. It also gains `role="img"` and `aria-label="Ensemble Exclusive"`; the sources had no accessible name.
- **Layout without floats.** The sources used `float:left` on entries (width 100%) and tag chips (33% / 50% at ≤1024px). The component reproduces this with a flex-wrap `<ul>` of 33% chips (50% at `max-width: 1024px`) and block entries, keeping the same paddings: entry `pb-sp-l` (2rem), chip `padding-bottom: .75rem`, label `ml-sp-m` 16px/300, description `margin-bottom: .2rem`.
  - Side effect: the accordion panel's own 24px bottom padding now shows below the last entry. Previously the floated content hung over it.
- **TravelGuides note spacing.** The closing `<p class="pt-16"><i>` had a 4rem top padding that the floats cancelled out in practice (the `<p>` box started above the floated entries). The component keeps what actually rendered: no extra padding, so the gap is the entry's 2rem bottom padding.
- Entry titles keep the source style (`padding-top: 5px; font-size: 1.5rem; m-0 font-normal`). The h3 (TravelGuides) vs h4 (others) difference is now the `entryHeadingLevel` prop.
- The 107px desktop gutter (`scr-1024:pl-[107px] scr-1024:pr-[107px]`) was identical in all four copies and is now built into the component.
- Dropped:
  - Hotel's `console.log` on mount.
  - Hotel's in-place mutation of `fields.type` ('Experiences' → 'Nearby Experiences'). That belongs in the adapter.
  - Ship/Cruise's scoped `@media (max-width:575px) .gap-x-8` rule, which was dead: scoped CSS can't reach the Accordion button.
  - All `provide('data'/'content')` calls.

### Caveats

- The Contentful adapters (Hotel ordering/icon tables, Ship/Cruise type maps, TravelGuides label map) are deliberately not part of the component. They should live in each section when it migrates.
- `Accordion.vue` builds element IDs from a 10-word `numbersMap`, so an 11th or later panel gets `…-undefined` IDs. A Hotel with more than 10 highlight types could hit this. This is a pre-existing Accordion limitation and Accordion has not been changed.
- Section frames (`range-recommends-wrapper` padding `64px 0`, margins, `section-structure body-container`) stay with the calling section.

## IconFactGrid

### Files

- `design-system/IconFactGrid.vue`
- `design-system/IconFactGrid.stories.ts` (`Components/Facts/Icon Fact Grid`)
- `design-system/__tests__/IconFactGrid.test.js` (5 tests)

### Replaces

- `TravelGuides/components/FactsIconGrid/FactsIconGrid.vue` + `FactItem.vue` (used by `TravelGuides/sections/FastFactsSection.vue`)
- `ShipProfileDetails/Components/AtAGlance/AtAGlanceIconGrid.vue` + `AtAGlanceItem.vue` (used by `ShipProfileDetails/Sections/ShipProfileDetailsAtAGlanceSection.vue`)
- `CruiseLineDetails/Components/AtAGlance/AtAGlanceIconGrid.vue` + `AtAGlanceItem.vue` (used by `CruiseLineDetails/Sections/CruiseLineDetailsAtAGlanceSection.vue`)
- The icon-fact `<dl>` inside `OffersPage/Sections/OffersOfferDetailCruiseFacts.vue` and `OffersPage/Sections/OffersOfferDetailsHotelFacts.vue`

### Relationship to `AtAGlance`

- `design-system/AtAGlance.vue` is the redesigned at-a-glance block, already used by `HotelDetailsAtAGlanceSection`: fixed 4 columns (2 at ≤480px), 48px icons, Fields 24px labels.
- It cannot express the legacy layouts: 3 or 5 per row, native ~75px illustrations, the `caption-text-3` eyebrow, or the offer type scale.
- `IconFactGrid` sits alongside it and does not compose it, because none of AtAGlance's layout or type rules carry over. If Ship and Cruise line are later redesigned onto `AtAGlance`, the `fluid` / `fixed` variants can be retired.

### Props / variants

- `items: IconFactItem[]`, each `{ icon, label (HTML), value? (HTML), href?, italic? }`. Items with an empty `label` are skipped.
- `variant: 'wrap' | 'fluid' | 'fixed' | 'offer'`, default `wrap`:
  - `wrap` (travel guide fast facts): flex-wrap; below 1024px one centred column with items at 70%; from 1024px rows of three at 30%, item height 200px, `margin-bottom: 2.75rem`, gap 1rem.
  - `fluid` (ship profile): grid of 2 columns, 3 from 1024px, gap 1rem; 75×75 icon box; value width 284px from 1024px.
  - `fixed` (cruise line): 172px tracks; 2 columns, 3 from 640px, 5 from 1024px; gap 2.9rem; centred; odd last item spans the row at ≤375px; item min-height 140px from 1024px.
  - `offer` (offer detail facts): `heading-text-3` label, `subtitle-text-3` value, items `min-w-[206px]`; 1 column, 2 from 461px; `gap-y-sp-xl gap-x-sp-3xl`.
- `title?`: eyebrow heading (`caption-text-3`), rendered as given (e.g. "FAST FACTS").
- `headingLevel: 'h2' | 'h3'`, default `h2`.
- `singleRowWhenFits?: boolean` (`offer` only): uses the existing `composables/useSingleRowWhenFits` with gap 32 / min item width 206, as the cruise-facts section did.
- Exported types: `IconFactItem`, `IconFactGridVariant`.

### Mapping from the old components

| Source                | Items                                                                             | Props                                     |
| --------------------- | --------------------------------------------------------------------------------- | ----------------------------------------- |
| FastFactsSection      | `facts.map(f => ({ icon: f.iconName, label: f.title, value: f.text }))`           | `variant="wrap"`, `title="FAST FACTS"`    |
| Ship AtAGlance        | same mapping                                                                      | `variant="fluid"`, `title="AT A GLANCE"`  |
| Cruise line AtAGlance | same mapping; keep the `name + '<br/>' + guests` value composition in the section | `variant="fixed"`, `title="AT A GLANCE"`  |
| Offer cruise facts    | see below                                                                         | `variant="offer"`, `single-row-when-fits` |
| Offer hotel facts     | items from `hotelStyle` / `airportDistance` / `hotelSetting` / `hotelRooms`       | `variant="offer"`                         |

Offer cruise facts: build items from `content.route`, `content.dateRange`, `` `${duration} ${durationType}` ``, and the ship. For the ship:

```js
{
  icon: 'cruise-illustration',
  label: 'Ship',
  value: shipReference?.fields.name ?? content.ship,
  href: shipReference ? `/ship/${slug}` : undefined,
  italic: true,
}
```

### Differences from the current site

- **Fact text width (`wrap`).** `w-[345px]` overflowed the 70%-wide mobile item. It is now `w-[345px] max-w-full`.
- **`fixed` item width.** The cruise item rule set 188px at ≥1024px, wider than its own 172px track (its comment says 172). It is now capped at 172.
- **Cruise full-bleed breakout dropped.** `width:100vw; margin: calc(50% - 50vw)` and the 1680px / 6rem-padded content box are gone. This was section-frame hackery and a horizontal-scroll risk; the caller owns width.
- **Cruise title margin.** Was `mb 3rem` at all widths. Normalised to the other grids' `mb-sp-xl` → `scr-1024:mb-sp-2xl`.
- **Ship value colour.** Hard-coded `#020617` replaced with `text-primary`.
- **Hotel offer facts markup.** Used `<label>` and `<p>`. Normalised to the cruise version's `<dt>` / `<dd class="m-0">`.
- **Hotel offer facts columns.** Switched to 2 columns only at 1024px. Normalised to the cruise version's 2 columns from 461px, the deliberate breakpoint (2 × 206 + gap). On tablets this shows 2 columns where the hotel previously showed 1.
- **Cruise ship link.** The value link was an Inertia `<Link>` and the icon a plain `<a>`. Both are now plain `<a>`, since no DS component depends on Inertia. The icon link gets `tabindex="-1" aria-hidden="true"` because it duplicates the value link. SPA navigation for that one link becomes a full page load.
- **Typography classes.** `subtitle-text-*` and `heading-text-*` live in `@layer base` (`src/css/_text.css`) and cannot be `@apply`'d from a scoped SFC style (Tailwind errors). They are bound in the template per variant instead.

### Caveats

- The offer sections' surrounding pieces stay in the sections: logo image, intro copy, price/taxes block and `GetYourQuoteForm`.
- The `wrap` variant keeps the source's legacy behaviour, including a fixed 200px item height from 1024px, so long values can overflow.
- `HotelDetails/Components/AtAGlance/*` is dead code (see Not consolidated).

## AmenityShowcase

### Files

- `design-system/AmenityShowcase.vue`
- `design-system/AmenityShowcase.stories.ts` (`Components/Offers/Amenity Showcase`)
- `design-system/__tests__/AmenityShowcase.test.js` (4 tests)

### Replaces

- `OffersPage/Sections/OffersOfferDetailSingleAmenity.vue`
- `OffersPage/Sections/OffersOfferDetailTwoVerticalAmenities.vue`

Both are registered in `MainComponentsMap.ts` (`offers-offer-details-single-amenity`, `offers-offer-detail-two-vertical-amenities`) but currently render hard-coded lorem ipsum and fixed ctfassets images. The component gives them a content-driven API.

`design-system/ExclusiveAmenitiesCard.vue` is a different pattern (green card with a bulleted list of amenity strings), so it is not reused. `AmenityShowcase` is image + title + body.

### Props / variants

- `items: AmenityShowcaseItem[]`, each `{ title, body? (HTML), image?, imageAlt? }`.
- `variant: 'split' | 'stacked'`, default `split`:
  - `split`: each item on its own row, image | copy side by side from 1024px, stacked below. The single-amenity layout.
  - `stacked`: one row of items, each image over its copy (`gap-sp-l`), two to a row from 1024px. The two-vertical layout.
  - Both use `grid-cols-1 scr-1024:grid-cols-2 gap-sp-xl`; copy column `flex-col gap-sp-m`; item title `heading-text-3`; body `body-text-3`.
- `title?`: section heading (`heading-text-2 mb-sp-m`, e.g. "Amenity").
- `headingLevel: 'h2' | 'h3'`, default `h2`.
- `itemHeadingLevel: 'h3' | 'h4'`, default `h3`.
- Exported types: `AmenityShowcaseItem`, `AmenityShowcaseVariant`.

### Mapping from the old components

- **Single amenity:** `variant="split" title="Amenity"` with one item.
- **Two vertical amenities:** `variant="stacked"` with two items.

### Differences from the current site

- **Heading outline.** The single-amenity source used `<h3>` for both the section heading and the item title, which flattens the outline. The component defaults to h2 / h3.
- **Images.** Raw `<img>` became `Common/CloudinaryImage` with `sizes` for a half-row slot. Non-Cloudinary URLs pass through unchanged.
- **Body.** Plain-text `<p class="body-text-3">` became an HTML body in a `body-text-3` div.

### Caveats

- There is no Contentful content model for these sections yet. Once one exists, the section adapters only need to map fields onto `items`.
- The single-amenity source's own container padding and margin is section-frame CSS and stays with the caller.

## Not consolidated

- **Terms accordion:** `OffersPage/Sections/OffersOfferTermsAndConditions.vue` already uses DS `Accordion` with `variant="simple"`, so it is already covered. Note: it falls back to `'<p>lorem ipsum dolor</p>'` when the description is empty.
- **`HotelDetails/Sections/HotelDetailsAtAGlanceSection.vue`:** already covered by `design-system/AtAGlance.vue`, which it already uses.
- **`HotelDetails/Components/AtAGlance/{AtAGlanceIconGrid,AtAGlanceItem}.vue`:** dead code. Nothing imports them since the Hotel section moved to DS `AtAGlance`. Safe to delete.
- **`HotelDetails/Sections/HotelDetailsDidYouKnowSection.vue`:** already covered by `design-system/DidYouKnow.vue`, which it already uses (a thin adapter plus margin).
- **`TravelGuides/sections/RangeRecommendsSection.vue`:** not a recommendations accordion. It renders `TitleWithCTA` + `AnchorsGrid`, and the accordion is commented out. Out of scope for this family.
- **`Story/components/TextBlock.vue`, `Story/Sections/StoriesStoryMain.vue`, `Listicles/components/listiclesListicleMainCopy.vue`:** already covered by `design-system/ProseBlock.vue` (`title`, HTML `body`, `measure="reading"` = 664px). The deltas cannot be fixed without changing ProseBlock:

  - TextBlock's desktop title→body gap is 64px (`gap-sp-2xl`) against ProseBlock's 16px. The offers branch of StoriesStoryMain already overrides it to 24px.
  - StoriesStoryMain adds `mt-sp-m` to paragraphs.
  - TextBlock's `author` eyebrow is always passed as `""` at both call sites, so it is unused.
  - The offers-mode `p:empty { min-height: 0 }` tweak.

  If the 64px story rhythm must stay, a `gap` / `rhythm` option on ProseBlock is the right fix, not a new component.

- **`OffersPage/Sections/OffersOfferDetailCopy.vue`:** already covered by ProseBlock, which it already uses. It is also not registered in `MainComponentsMap.ts`.
- **`OffersPage/Sections/OffersOfferDetailCopyBlock.vue`:** already covered by ProseBlock (`measure="reading"`). Deltas: the source heading is `<h3>` where ProseBlock's is a fixed `<h2>`, max-width is 665 vs 664, and the source restores disc bullets on `ul` / `li` (`padding: revert`), which ProseBlock does not do. These belong as a ProseBlock enhancement, not a duplicate.
- **`OffersPage/Sections/OffersOfferDetailSupportingCopy.vue`:** one-off (title + standfirst + 664px image + body). It can be composed in the section from ProseBlock + FigureBlock (or `EditorialFigure` with `variant="narrow"`). Nothing repeated to generalise.
- **`OffersPage/Sections/OffersOfferEnsembleExclusive.vue`:** one-off (BetweenLinesDivider + circular logo or "Offer" pill + title/desc/book label on a centred 664px measure). Nothing else shares it.
- **`OffersPage/Sections/OffersOfferDetailLocation.vue`:** one-off placeholder with a hard-coded "Address Goes Here", the Statue of Liberty coordinates and `api-key="YOUR_GOOGLE_MAPS_API_KEY"`. Not a real component yet.
- **`StaticPages/StaticPageContent.vue`:** a page header plus body, not a content block. It has a 10rem spacer div, Breadcrumbs, `SectionTitleH1` with "Cruise Tips" / lorem fallbacks, and an HTML description inside a `<p>` (invalid nesting when the HTML contains `<p>`). It overlaps `PageIntro` and the header family more than this one.
- **Section frames** (`*RecommendationsSection.vue`, `*AtAGlanceSection.vue`, `FastFactsSection.vue`, `RecommendationsAccordionBox.vue`): these become thin Contentful adapters over the new components. Their remaining job is the `section-structure body-container` frame plus margins, which is page layout and not a DS concern. HotelDetailsRecommendationsSection also carries roughly 300 lines of unused static `recommendationsData` / `recommendationsData1` fixtures and an `import { title } from 'process'`, which can be deleted on migration.

## Site bugs found

- `HotelDetails/`, `ShipProfileDetails/` and `CruiseLineDetails/` `RecommendationsAccordion.vue`: the inline Ensemble Exclusive SVG draws the second "E" on top of the first, so the wordmark is missing a letter. The SVG also has no accessible name.
- `HotelDetails/Components/RecommendationsAccordion/RecommendationsAccordion.vue`: `console.log` on mount, and in-place mutation of `fields.type`.
- `TravelGuides/components/FactsIconGrid/FactItem.vue`: `w-[345px]` overflows the 70%-wide mobile item.
- `CruiseLineDetails/Components/AtAGlance/AtAGlanceItem.vue`: item width of 188px at ≥1024px exceeds its 172px track.
- `Accordion.vue`: IDs come from a 10-word `numbersMap`, so the 11th and later panels get `…-undefined` IDs.
- `OffersPage/Sections/OffersOfferTermsAndConditions.vue`: falls back to `'<p>lorem ipsum dolor</p>'` when the description is empty.
- `StaticPages/StaticPageContent.vue`: HTML description rendered inside a `<p>` (invalid nesting).
