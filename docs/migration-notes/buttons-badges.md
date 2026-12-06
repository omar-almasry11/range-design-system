# Migration notes: brand logos, icon buttons, social links and badges

This family covers the brand marks (Range wordmark, "by Ensemble", Ensemble sign text, Ensemble Exclusive seal), the 48px round icon button, the social "follow us" row and pill badges. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file has been modified and no site imports have changed yet.

Tests:

```sh
npm test -- run src/components/__tests__/BrandLogo.test.js
npm test -- run src/components/__tests__/IconCircleButton.test.js
npm test -- run src/components/__tests__/SocialFollowLinks.test.js
npm test -- run src/components/__tests__/PillBadge.test.js
```

No brand artwork was redrawn or recoloured. All 28 SVG `d` strings in `BrandLogo` were extracted programmatically from the source files and verified to match the sources byte for byte. No new member-facing copy was written; story copy is generic placeholder text.

## BrandLogo

### Files

- `design-system/BrandLogo.vue`
- `design-system/BrandLogo.stories.ts` (`Components/Brand/BrandLogo`)
- `design-system/__tests__/BrandLogo.test.js`

### Replaces

- `Common/RangeHeaderLogo/RangeInvertedLogo.vue`
- `Common/ByEnsembleLogo.vue`
- `OffersPage/components/EnsembleSignText.vue`
- `OffersPage/components/EnsembleExclusiveCircularLogo.vue` (also used by DS `ExclusiveAmenitiesCard`)
- `Common/RangeHeaderLogo/RangeHeaderLogo.vue`: only the inner `<svg class="app-logo">` (see Caveats)

### Props / variants

- `mark: 'range' | 'by-ensemble' | 'ensemble' | 'ensemble-exclusive-seal'`, default `range`.
- `inverted?: boolean`: switches from `fill-primary` to `fill-white`. The seal ignores it.
- `label?: string`: overrides the accessible name. Defaults are "Range", "by Ensemble", "Ensemble" and "Ensemble Exclusive".
- `decorative?: boolean`: sets `aria-hidden="true"` and removes `role` / `aria-label`.
- Intrinsic `width` / `height` come from the source exports: 126×40, 102×18, 73×15 and 78×100. A class overrides them (CSS beats SVG attributes), so the header's `.app-logo` and AppHeader's `.ensemble-logo.*` rules keep working.

### Mapping from the old components

| Old usage                                                     | New usage                                                                                                                        |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `RangeHeaderLogo` inner svg                                   | `<BrandLogo />`; the site's `.app-logo` class keeps its responsive sizing                                                        |
| `RangeInvertedLogo`                                           | `<BrandLogo inverted />`                                                                                                         |
| `ByEnsembleLogo` in AppHeader                                 | `<BrandLogo mark="by-ensemble" />`, keeping `class="ensemble-logo mobile\|desktop"` (those rules already set `fill-primary`)     |
| `ByEnsembleLogo` in LogosAndSocial (`class="… fill-white"`)   | `<BrandLogo mark="by-ensemble" inverted />`                                                                                      |
| `ByEnsembleLogo` in FooterTemplate (no fill)                  | `<BrandLogo mark="by-ensemble" />` (see Differences)                                                                             |
| `EnsembleSignText`                                            | `<BrandLogo mark="ensemble" inverted />`                                                                                         |
| `EnsembleExclusiveCircularLogo`                               | `<BrandLogo mark="ensemble-exclusive-seal" />`; add `decorative` where it sits next to a heading, as in `ExclusiveAmenitiesCard` |
| `OffersOfferEnsembleExclusive` passing `:classes` to the seal | Use a plain `class` (the seal ignored `:classes`)                                                                                |

### Differences from the current site

- **FooterTemplate "by Ensemble" colour.** It had no fill and rendered default black. It now gets `fill-primary` (#020617), a near-black difference that is barely visible.
- **One set of paths for the Range wordmark.** The header (viewBox 430.42×137) and the inverted footer logo (viewBox 126×40) are the same artwork at two scales; spot-checked coordinates scale proportionally. `BrandLogo` keeps the header's higher-precision path. Rendered at 126×40, the drawing is 125.7×40, centred: a sub-pixel difference from `RangeInvertedLogo`.
- **Fill handling.** Per-path `fill="white"` attributes on `RangeInvertedLogo` and `EnsembleSignText` became a root `fill-white` class. The colour is unchanged, and consumer fill classes now work (as they already did for `ByEnsembleLogo`). The seal keeps its per-path black/white fills unchanged.
- **Accessible names.** `RangeInvertedLogo`'s `aria-label="Range by Ensemble"` was wrong (the artwork is only "Range") and is normalised to "Range". `ByEnsembleLogo` and `EnsembleSignText` had no accessible name; they now have one.

### Caveats

- `RangeHeaderLogo`'s fixed wrapper, home link (`<a href="/" aria-label="Range — Home">`) and scroll-shrink animation stay in the site. They depend on `RangeHeaderLogoStore`, which needs the wrapper and svg element refs.
- To migrate the header, keep the wrapper/link in AppHeader and pass the `BrandLogo` element (`ref.value.$el`) to `logoStore.setLogoRef`.

## IconCircleButton

### Files

- `design-system/IconCircleButton.vue`
- `design-system/IconCircleButton.stories.ts` (`Components/Buttons/IconCircleButton`)
- `design-system/__tests__/IconCircleButton.test.js`

### Replaces

Generalises the 48px round icon-button pattern, currently spread across:

- the global `.button-icon-1` / `.button-icon-2` rules in `src/css/_forms.css`
- the per-icon `<a class="button-icon-1">` in `Common/SocialIcons.vue`
- the icon button in `StyleGuide/ButtonsStyleGuide.vue` (the intended spec)
- the hand-rolled `<button class="button-icon-1"><a>…</a></button>` in `AuthorPage/Components/AuthorDetails.vue` (invalid nesting: an anchor inside a button)
- the commented-out `button-icon-2` block in `FindAnAdvisorPage/Sections/FindAnAdvisorDetailOpenerBio.vue`

### Props / variants

- `label` (required): the accessible name.
- `href?`: renders an `<a>` when set, otherwise `<button type="button">`.
- `newTab?`: adds `target="_blank" rel="noopener noreferrer"` and appends " (opens in a new tab)" to the label.
- `inverted?`
- Default slot: the icon.
- Emits `click`.

### Mapping from the old components

- Styles are self-contained; nothing relies on the global `.button-icon-1`. The circle is 48px, `bg-neutral-200`, `rounded-full`, `p-2`, with a 24px icon using `fill:none` and `stroke:currentColor`.
- Hover is `bg-black` with a white icon, matching `SocialIcons` and the global hover rules.
- `<a class="button-icon-1" href="…">` → `<IconCircleButton :href="…" label="…">` with the icon in the slot.
- AuthorDetails' `<button><a>` → a single `<IconCircleButton :href>` (or use `SocialFollowLinks`, below).

### Differences from the current site

- The source hover sets `svg fill-black`. On a black circle that looks the same as `fill:none`, so it is simplified.
- The global `.button-icon-1:hover svg path { stroke:#fff !important }` becomes `svg path { stroke: currentColor }`. This also covers the X illustration, whose path hard-codes `stroke="#020617"` (equal to `--color-primary`).
- **Inverted** is `bg-primary` with a white icon, turning `bg-white` with a primary icon on hover. In the source the inverted hover rendered white-on-white because of the global `path { stroke:#fff !important }` bug. No site code passes `inverted`, so a working version was chosen.
- **AuthorDetails buttons become circles.** They had no `rounded-full` (square), because only `SocialIcons`' scoped CSS rounded them. This is treated as drift: the style guide and Figma use circles.

### Caveats

- Stroke width varies by element. In `<button>` mode the global `_elements.css` rule `button svg { stroke-width:1.5px }` still applies; `<a>` mode keeps lucide's width of 2, as `SocialIcons` does today. This is deliberately not overridden.
- TikTok renders as an outline. Its illustration is `fill="currentColor"`, but the `fill:none` rule turns it into an outline, as on the live site today. Kept for fidelity.
- DS `ShareBar` uses the same circle but hovers to **white** with a primary icon. It could later compose `IconCircleButton` with a hover option; it has not been changed.

## SocialFollowLinks

### Files

- `design-system/SocialFollowLinks.vue`
- `design-system/SocialFollowLinks.stories.ts` (`Components/Social/SocialFollowLinks`)
- `design-system/__tests__/SocialFollowLinks.test.js`

### Replaces

- `Common/SocialIcons.vue`, used in HomePage `InstagramPhotosSection`, HomePage `FooterTemplate`, `Listicles/ListiclesTemplate` and `AppFooter/LogosAndSocial`
- the social half of `AppFooter/LogosAndSocial.vue`
- the manual social buttons in `AuthorPage/Components/AuthorDetails.vue`

### Props / variants

- `networks?: SocialNetwork[]`: `'facebook' | 'instagram' | 'pinterest' | 'tiktok' | 'youtube' | 'x'`. Default is the footer set of five.
- `urls?: Partial<Record<SocialNetwork, string>>`: overrides Range's own accounts. A network with no URL is skipped.
- `labels?: Partial<Record<SocialNetwork, string>>`
- `inverted?`
- `spacing?: 's' | 'sm' | 'm'`: 8, 12 or 16px gaps; default `sm`.
- Renders a `<ul>` of `IconCircleButton` links that open in new tabs.
- Exported type: `SocialNetwork`.

### Mapping from the old components

`SocialIcons :icons="[...]"` → `SocialFollowLinks :networks="[...]"`, choosing `spacing` to match the old wrapper:

| Old wrapper                                            | `spacing`      |
| ------------------------------------------------------ | -------------- |
| InstagramPhotosSection `.buttons-wrapper` (`gap-sp-s`) | `"s"`          |
| FooterTemplate and Listicles (`gap-sp-sm`)             | default (`sm`) |
| LogosAndSocial `.social` (`gap-sp-m`)                  | `"m"`          |

`SocialIcons` rendered bare anchors and left gaps to the parent; `SocialFollowLinks` owns its list and gap, so the wrapper divs can be removed.

AuthorDetails → `:networks="['x','instagram']"` with `:urls="{ x: componentData.x, instagram: componentData.instagram }"`. Pass `labels` with the author's name.

Icons and URLs are copied exactly:

- Icons: lucide Facebook, Instagram and Youtube; DynamicIcon `x-illustration`, `pinterest-illustration` (27×27) and `tiktok-illustration` (24×24).
- Default URLs and "Range on …" labels are copied from `SocialIcons`.

### Differences from the current site

- `SocialIcons`' `'link'` entry pointed at `http://google.com`. That is a share action, so it is not supported; use `ShareBar`.
- `'x'` crashed `SocialIcons` because `iconComponents.x` was undefined. Here, `x` works when a URL is given.
- The unused `background` and `color` props are not carried over.

### Caveats

- `ListiclesTemplate` uses `['facebook','instagram','link']`. On a listicle page that is really a _share_ row, so migrate it to DS `ShareBar`, not `SocialFollowLinks`.
- LinkedIn (from the commented-out advisor bio) is not included. It would need a lucide `Linkedin` entry.

## PillBadge

### Files

- `design-system/PillBadge.vue`
- `design-system/PillBadge.stories.ts` (`Components/Badges/PillBadge`)
- `design-system/__tests__/PillBadge.test.js`

### Replaces

- `Common/Sections/Filters/Components/LabelBadge.vue`, used in FindAnAdvisor `AdvisorCard` and `FindAnAdvisorBioDescription`
- `OffersPage/components/EnsembleExclusiveBadge.vue`, used in `OffersOfferDetailOfferIntro`, `RangeBestAwards/awards-offer-card` and (commented out) `OffersOfferEnsembleExclusive`

### Props / variants

- `variant: 'outline' | 'ensemble-exclusive'`, default `outline`.
- `label?`: `ensemble-exclusive` defaults it to "Exclusive".
- Default slot overrides the label.
- The `ensemble-exclusive` variant composes `BrandLogo mark="ensemble" inverted`.
- Native listeners such as `@click` fall through to the root.
- Exported type: `PillBadgeVariant`.

### Mapping from the old components

| Old usage                                                             | New usage                                                                                |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `<LabelBadge :label="x" />`                                           | `<PillBadge :label="x" />`                                                               |
| Overflow tag `'+'+moreLabel`                                          | ``<PillBadge :label="`+${moreLabel}`" />``                                               |
| `<EnsembleExclusiveBadge :classes="[...]" />`                         | `<PillBadge variant="ensemble-exclusive" :class="[...]" />`                              |
| `EnsembleExclusiveBadge` with default `classes` (`awards-offer-card`) | `<PillBadge variant="ensemble-exclusive" class="absolute bottom-[12px] right-[12px]" />` |

Styles are copied verbatim:

- Outline: `h-sp-xl p-sp-ml rounded-[30px] border-[thin] border-solid border-[grey]` with a `font-secondary text-base` label.
- Ensemble-exclusive: `rounded-[20px] bg-primary px-sp-ml py-sp-s gap-sp-s text-white`.

### Differences from the current site

- **Positioning is not built in.** `EnsembleExclusiveBadge`'s default `classes` were `absolute bottom-[12px] right-[12px]`; pass them explicitly where needed (see table).
- **Typo fix.** The source label class `font-gibson;` was invalid. It is normalised to `font-secondary`, which is Gibson.
- **Element changes.** The `<label>` (no form control) became a `<span>`. The root changed from `flex` to `inline-flex`; inside the flex parents used today this makes no difference.
- **LabelBadge cruft dropped.** Its `emits('action')` had no listener anywhere. Its `.filter-item-selected-container` class, the dead `countRows()` with a `console.log`, and the unused `.icon-container` CSS are not carried over.

### Caveats

- `h-sp-xl` plus `p-sp-ml` actually renders 50px tall. This is kept for pixel fidelity and commented in the code.
- `border-[grey]` (#808080) has no token. The nearest are `neutral-500` (#b5b9be) and `neutral-400` (which DS `FilterItemSelected` uses). Standardising on one is suggested.
- `OfferCard` / `OfferCardGrid` (created alongside) should use `PillBadge variant="ensemble-exclusive"` and `BrandLogo mark="ensemble-exclusive-seal"` for the Exclusive pill or seal, rather than importing the OffersPage components.

## Not consolidated

### Buttons

- **`Buttons/PrimaryButton.vue`, `Buttons/SecondaryButton.vue`, `Buttons/DangerButton.vue`:** dead code. These are Laravel Breeze scaffolding (`gray-800`, `indigo-500` focus ring, `dark:` variants, uppercase `tracking-widest`). Nothing imports them, including the `/dashboard` admin UI (`Pages/Dashboard|Login|Register.vue` use `resources/js/dashboard/*`). Safe to delete later.
- **`Buttons/Button.vue`:** effectively dead. `HomePage/components/CallToActionWimage/CallToActionModalFormv3.vue` and `v4.vue` import it but never render it. The spec is otherwise covered by `CtaButton`.
- **`Buttons/LinkButton.vue`:** dead code. Its Inertia `<Link>` with `btn link-btn btn-kty-outline` classes has no importers.
- **`Buttons/ArrowButton.vue`:** dead code with no importers (a dotted-border arrow circle). If an arrow button is needed later, use `IconCircleButton` with a lucide `ArrowRight` / `ArrowDown` in the slot.
- **`StyleGuide/ButtonsStyleGuide.vue`:** the intended spec, already covered:
  - Pill `button` → `CtaButton` `secondary`. The global `button` style in `_elements.css` is a black outline on white, turning black on hover.
  - `button.inverted` → `CtaButton` `secondary inverted`.
  - `.button-icon-1` → `IconCircleButton`.
  - The page itself is a style-guide section wired to `style-guide-component`, so it stays in place.

### Badges and ratings

- **`Common/Sections/Filters/Components/StarsRating.vue`:** partially covered by DS `StarRating`, so not duplicated.
  - Both draw `hotel-black-stars` / `hotel-half-black-star` via DynamicIcon.
  - `StarsRating` differs: 12px stars (`w-3 h-3`), `gap-1`, and no reveal animation. `StarRating` has 19px/16px stars, a 15px/10px gap and an animation.
  - Recommended follow-up: add `size: 'sm' | 'md'` and `animated` props to `StarRating` (not done as part of this work).
  - Used by `HotelDetails/Sections/HotelDetailsStarRating.vue` (hard-coded `:stars="5"`) and imported in `HotelDirectory/components/HotelDirecotryAnchorGrid.vue`.
- **`OffersPage/components/StarIcon.vue`:** dead code. Its only usage is commented out in `OffersOpenerTitle.vue`. It is a single filled star in `#020617`, which `StarRating` covers.
- **`RangeBestAwards/awards-winner-badge.vue`:** one-off Contentful section (`awards-winner-badge`) with nothing comparable elsewhere: a gold-bordered dark card with a sparkle icon and Winner title/subtitle. It fails the two-or-more-usages rule. A good candidate for the awards family if a second winner surface appears.
- **`RangeBestAwards/awards-state-band.vue`:** too different. It is a full section with a hero band, countdown timer, scroll-to CTA and vh-scaled typography, not a badge; it belongs with awards and hero sections. Its `.vote-cta` is essentially `CtaButton` `large` with a white fill.

### Logos and social

- **`AppFooter/LogosAndSocial.vue`:** one-off footer composition. It becomes `<BrandLogo inverted />` + `<BrandLogo mark="by-ensemble" inverted />` + `<SocialFollowLinks spacing="m" />` inside its existing flex layout. HomePage `FooterTemplate.vue` has the same trio and should migrate the same way. A combined footer brand bar belongs to the footer family.
- **`RangeBestAwards/awards-share.vue`:** already covered by DS `ShareBar`. It is a padded wrapper around `<ShareBar :buttons="['facebook','link','instagram']" />`.
- **`RangeBestAwards/awards-share-icon.vue`:** one-off icon (a share arrow SVG), used only by `awards-partner-nomination.vue`. It belongs in the DynamicIcon map or lucide `Share`, not in a DS component.

## Site bugs found

- `Common/SocialIcons.vue`: the `'link'` entry points at `http://google.com`, and passing `'x'` crashes the component because `iconComponents.x` is undefined.
- `AuthorPage/Components/AuthorDetails.vue`: renders an `<a>` inside a `<button>` (invalid nesting), and the buttons are square because `rounded-full` only came from `SocialIcons`' scoped CSS.
- Global `.button-icon-1:hover svg path { stroke:#fff !important }`: makes an inverted icon button render white-on-white on hover.
- `Common/RangeHeaderLogo/RangeInvertedLogo.vue`: `aria-label="Range by Ensemble"` is wrong; the artwork is only "Range".
- `OffersPage/components/EnsembleExclusiveBadge.vue`: label class `font-gibson;` is invalid.
- `OffersOfferEnsembleExclusive` passes `:classes` to `EnsembleExclusiveCircularLogo`, which ignores it.
- `Common/Sections/Filters/Components/StarsRating.vue`: `:key="half"` references an undefined variable.
