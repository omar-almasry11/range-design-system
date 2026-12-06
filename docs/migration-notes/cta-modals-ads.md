# Migration notes: CTAs, modals and ad slots

This family covers the HubSpot CTA modal form, the call-to-action banners (image, panel and bar) and the ad slot. All paths are relative to `resources/js/components/`; the new components (plus one shared types file) live in `design-system/`. No existing site file has been modified. Story copy is generic placeholder text and makes no brand claims.

`CtaModalForm` composes `HubspotFormEmbed.vue` (with `skin="none"`, see the forms migration notes) and has no loader of its own. If `HubspotFormEmbed`'s API changes (`portalId` / `formId` / `targetId` / `skin`, `ready` / `submitted` emits), update `CtaModalForm` to match.

Tests:

```sh
npm test -- run src/components/__tests__/CtaModalForm.test.js
npm test -- run src/components/__tests__/CtaBanner.test.js
npm test -- run src/components/__tests__/AdSlot.test.js
```

## CtaModalForm

### Files

- `design-system/CtaModalForm.vue`
- `design-system/CtaModalForm.types.ts`
- `design-system/CtaModalForm.stories.ts` (`Components/CTA/CtaModalForm`)
- `design-system/__tests__/CtaModalForm.test.js` (8 tests)

### Replaces

- `HomePage/components/CallToActionWimage/CallToActionModalForm.vue`
- `HomePage/components/CallToActionWimage/CallToActionModalFormv2.vue`
- `HomePage/components/CallToActionWimage/CallToActionModalFormv3.vue`
- `HomePage/components/CallToActionWimage/CallToActionModalFormv4.vue`
- `HomePage/components/CallToActionWimage/AdvisorCallToActionModalForm.vue`

### Props / variants

- `buttonText` (required): the trigger label.
- `formId` (required), `portalId` (default `'45008460'`): the HubSpot config.
- `title`, `description`: rendered as HTML. The description `<p>` is omitted when empty.
- `variant: 'solid' | 'arrow' | 'large'`: the trigger look. All three use `CtaButton`:
  - `solid`: the default black pill at full width.
  - `arrow`: `CtaButton` `inverted` with `!border-black`, the large Gibson label and the 42×24 arrow.
  - `large`: `CtaButton` `large`.
- `headerStyle: 'plain' | 'display'`: `plain` is a bold heading with grey copy; `display` is the Fields `text-heading-1` title (max 410px) with Gibson subtitle-3 copy.
- `size: 'default' | 'wide'`: the dialog is `sm:max-w-xl` or `sm:max-w-[52rem]`. `wide` also applies the long form's `.form-columns-* {max-width:734px}` and the `hs_ideal_trip_length` / `hs_city` / `hs_state` row heights.
- `hiddenFields: Record<string, string>`: written into `input[name=…]` in HubSpot's `onFormReady` (input and change events are dispatched). The field's `.hs_<name>` wrapper is then hidden.
- `loadOn: 'click' | 'mount'`: default `click`, which loads js.hsforms.net on the first open.
- `modalId`, `formTargetId`: optional DOM ids. By default each instance gets a unique `cta-modal-form-N` and `…-form`.
- Emits: `open` (trigger clicked), `ready(formEl)`, `submitted(...hubspotArgs)`.

### Mapping from the old components

| Source                       | `variant` | `headerStyle` | `size`  | `formId`     | Other                                                                                              |
| ---------------------------- | --------- | ------------- | ------- | ------------ | -------------------------------------------------------------------------------------------------- |
| CallToActionModalForm (v1)   | `solid`   | `plain`       | default | `4031e61a-…` | `loadOn: 'mount'` to match exactly                                                                 |
| v2                           | `solid`   | `plain`       | `wide`  | `f675fa26-…` | `loadOn: 'mount'`                                                                                  |
| v3                           | `arrow`   | `display`     | default | `4031e61a-…` | lazy (default), as the source                                                                      |
| v4                           | `arrow`   | `plain`       | `wide`  | `f675fa26-…` | `loadOn: 'mount'`; `@submitted="() => window.fbq?.('track','Lead')"`                               |
| AdvisorCallToActionModalForm | `large`   | `plain`       | `wide`  | `14e082cd-…` | `:hidden-fields="{ member_account_number: advisor.account_number, advisor_email: advisor.email }"` |

- Source props map directly: `modalButtonText` → `buttonText`; `title` and `description` keep their names.
- The advisor's `data.componentData.advisor` becomes the `hiddenFields` object in the parent.

### Differences from the current site

- **Unique ids (bug fix).** Every source hard-codes `#hs-scale-animation-modal` and `#hs-modal-form`. On pages with several CTAs (for example one per voyage in CruiseLineDetailsFeaturedVoyages, or v4 and the advisor form together on FindAnAdvisor) the ids are duplicated: every trigger opens the first overlay and HubSpot renders into the first target. The component generates ids per instance.
- **Hidden fields.** The advisor source fills them with `setTimeout(1000)` from mount and looks up `#member_account_number-<guid>`. The component uses the store's `onFormReady` hook instead, which avoids a race.
- **v4's Meta Pixel call.** v4's `onUpdated` → `fbq('track','Lead')` (plus `console.log`) is business logic. It is exposed as the `submitted` event instead.
- **Form skin.** The sources' form CSS is merged into one scoped `:deep()` skin, based on v3 (the most recent).
  - The `#message-<guid>` textarea selectors are generalised to `.hs-fieldtype-textarea textarea`.
  - v1/v2/v4/advisor styles were unscoped and leaked site-wide (e.g. the global `.hs-form-checkbox-display input`). That leak is gone.
- **Error messages.** v1 showed them red and small; v3 hid them completely, so users never saw any errors. The new skin hides per-field errors until mainStore's `.submit-attempted` class is set, then shows them red and small.
- **Heading weight.** `font-bold` became `font-medium`, because `_text.css` already forces `.font-bold` to 500.
- **Small screens (≤500px).**
  - The title shrinks to `text-heading-3` for both header styles. v3/v4 did this; in v1 the rule was nested so it never matched.
  - In the `arrow` variant the close button is positioned absolutely, 20px from the card's corner. In v3 it was relative to the fixed overlay (the viewport corner), which looked accidental.
- **Overlay scrolling.** `overflow-y-scroll` became `overflow-y-auto`, so there is no permanent scrollbar. The 250px bottom padding below 640px is kept (`max-sm:!pb-[250px]`).
- **v4 drift resolved in favour of v3:**
  - the `adding-left` typo (v4's padding-left was never applied)
  - arrow spacing below 1024px
  - no mobile font shrink
  - no `align-self:start` at ≤500px
- **Trigger alignment.** `arrow` keeps v3's `align-self: flex-end` (`flex-start` at ≤500px). `large` keeps the advisor's `align-self: center`.
- **Dropped:**
  - the `dark:` classes (the site never sets `.dark`)
  - the undefined `mobile-scroll-padding` class
  - unused imports (`documentToHtmlString` reading a non-existent `props.data`, `Button.vue`)
- **Preline.** The component calls `window.HSStaticMethods?.autoInit(['overlay'])` on mount, so overlays mounted after page load (including in Storybook) get bound. Preline guards against binding the same overlay twice.

### Caveats

- **Text casing.** `solid` and `arrow` add `!normal-case` to cancel `CtaButton`'s `capitalize`, so labels show as authored, as in the sources. `large` keeps `CtaButton`'s capitalize, as the advisor source did.
- **Arrow hover.** The `arrow` trigger now uses `CtaButton` inverted's hover (`bg-white/90`, border `white/90`). In v3 the hover did not change. This is the same trade-off `awards-vote-banner` already accepts.
- **`submitted` class.** The store's global `getHubspotFormSubmitted` flag set a `submitted` class on the form node. No CSS reads that class, so it is not carried over.
- **Storybook.** The stories load the live HubSpot forms (portal 45008460) when opened. Submit only with test data.
- **Preline listeners.** Preline 2.3 adds a document `keydown` listener on every `autoInit`. This is harmless (the handler is idempotent) but accumulates on pages with many instances.

## CtaBanner

### Files

- `design-system/CtaBanner.vue`
- `design-system/CtaBanner.stories.ts` (`Components/CTA/CtaBanner`)
- `design-system/__tests__/CtaBanner.test.js` (7 tests)

### Replaces

- `HomePage/components/CallToActionWimage/CallToActionWimage.vue`
- `HomePage/components/CallToActionWimage/CallToActionWimagev2.vue`
- `HomePage/components/CallToActionWimage/CallToActionWimagev3.vue`
- The presentational body (the inline panel) of `HomePage/Sections/CtaSectionv3.vue` and `HomePage/Sections/CtaSectionv4.vue`
- `RangeBestAwards/awards-vote-banner.vue`

`HomePage/Sections/CtaSection.vue`, `CtaSectionv2.vue` and `TravelGuides/sections/RangeRecommendsCTAsection.vue` become thin Contentful adapters around it.

### Props / variants

- `variant: 'image' | 'panel' | 'bar'`:
  - `image`: the copy column (308px at ≥1024) beside a 736px image, 1168:529, on a cream `#F9F5EF` `rounded-brd-lg` panel. Below 1024 the layout is column-reverse.
  - `panel`: a 4:1 band, max-w 1080px, `#357894`, white text. Light Gibson headline at 42px (72px from 1024) on the left, the action on the right.
  - `bar`: a full-bleed `#231f20` strip with shadow. Fields headline at 28px (32px from 768), a pill link 241px wide and 41px tall, `mb-11` / `scr-768:mb-sp-3xl`.
- `title` (HTML), `text` (HTML), `image`, `imageAlt`.
- `ctaText` plus either `ctaHref` (renders a `CtaButton` link) or `modal` (a `CtaModalFormOptions` object, which renders a `CtaModalForm` with `ctaText` as its label). The `#action` slot overrides both. With no `ctaText`, no action renders.
- `backgroundColor`, `textColor`: optional overrides of the variant's colours.
- `headingLevel: 'h2' | 'h3' | 'p'`, default `h2`; `ariaLabel`.
- Emits: `ctaClick`, `submitted` (passed through from the modal).

### Mapping from the old components

**CtaSection / CtaSectionv2** → `variant="image"`:

- `title = componentData.title`, `text = componentData.subTitle`, `image = componentData.imageUrl`, `ctaText = componentData.linkText`
- `textColor="#000000"`
- `:modal="{ formId: '4031e61a-…', title: 'Start planning your dream trip', description: '…' }"` (v2: `formId 'f675fa26-…'` and `size: 'wide'`)
- Keep the outer `.cta-section-wrapper.section-structure.body-container` (flex justify-center) in the adapter.
- `CallToActionWimagev3` is unused, but would map with `modal.variant: 'arrow', headerStyle: 'display'`.

**RangeRecommendsCTAsection** → `variant="image"` with title, text and image, and no `ctaText`. It renders no button, as the source did.

**CtaSectionv3** → `variant="panel"` with `title`, `ctaText = linkText` and `:modal="{ formId: '4031e61a-…', variant: 'arrow', headerStyle: 'display', title, description }"`.

**CtaSectionv4** → the same, with `modal: { formId: 'f675fa26-…', variant: 'arrow', headerStyle: 'plain', size: 'wide' }`. Add `@submitted` for the Meta Pixel.

**awards-vote-banner** → `variant="bar"` with `title = componentData.title || 'Want to vote…'`, `ctaText = linkText`, `ctaHref = linkUrl || '#'`, and `ariaLabel`.

### Differences from the current site

- **Title element (`image` variant).** The sources swapped `<h1 class="heading-1">` (mobile) for `<p class="display-text-4">` (desktop) using the JS `UIstore.getIsMobileBreakpoint`. That meant extra `h1`s on the page, and the wrong size if the window was resized. It is now one heading with CSS-only sizes that reproduce both: 32px, then 48px from 768, then 64px from 1024.
- **Image element.** `<img>` without alt became `CloudinaryImage`. Contentful and Cloudinary URLs now get srcset/webp, and alt falls back through `getImageAlt`.
- **Panel headline font.**
  - v3 used `font-family: Gibson`, which is never loaded (Typekit only provides `canada-type-gibson`), so live it falls back to sans-serif. It is now `font-secondary`.
  - v4 used `display-text-4` (64px) and the mobile `h1` (gated by an undeclared `isMobileBreakPoint`, so it always fell to the `<p>`). Normalised to v3's 42/72px.
- **Global CSS leaks gone.** v3/v4 declared `.call-to-action-wrapper` and `.cta-title` without scoping; `.cta-title` collides with `ImageCard`'s `cta-title` hook. The component has none of this.
- **Bar heading.** The `bar` variant's 32px is now the `text-heading-2` token. The 28px mobile size stays arbitrary, as in the source.

### Caveats

- **Panel `text`.** The `panel` variant can render `text`, but neither panel source displayed `subTitle`. The style (subtitle-3, light) is new.
- **Bar margins.** The `bar` variant keeps the source's outer bottom margin, which is page spacing inside a component.
- `CtaSectionv4.vue` has import/undeclared-variable bugs (see Site bugs found); check them when that adapter is migrated.

## AdSlot

### Files

- `design-system/AdSlot.vue`
- `design-system/AdSlot.stories.ts` (`Components/Ads/AdSlot`)
- `design-system/__tests__/AdSlot.test.js` (5 tests)

### Replaces

- `HomePage/components/AdPlaceholder/AdPlaceholder.vue`
- `HomePage/components/AdPlaceholder/InPageAd.vue`
- `HomePage/Sections/AdSectionA.vue` and `AdSectionB.vue` become thin adapters.

### Props / variants

- `kind: 'image' | 'vimeo' | 'youtube' | 'video'`
- `variant: 'banner' | 'feature'`
- `href`, `image`, `mobileImage`, `imageAlt`, `videoUrl`, `description` (HTML), and `label` (default `'Advertisement'`).

### Mapping from the old components

Use `fields = componentData.adBlock.fields` (AdPlaceholder) or `componentData.inPageAdvertisement.fields` (InPageAd). Then:

| Prop          | Source                                                                                                                                 |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `kind`        | `fields.type.toLowerCase()`                                                                                                            |
| `href`        | `fields.url`                                                                                                                           |
| `image`       | `fields.imageSrc`                                                                                                                      |
| `mobileImage` | `fields.mobileSizeImageSrc`                                                                                                            |
| `imageAlt`    | `fields.imageAlt`                                                                                                                      |
| `videoUrl`    | `fields.vimeoVideoId \| youtubeVideoId \| videoSrc` (these fields hold full embed or file URLs)                                        |
| `description` | `documentToHtmlString(fields.description)`, rendered in the adapter                                                                    |
| `variant`     | AdSectionA's `isTypeA` (a Vimeo, YouTube or Video creative) → `feature`; everything else, including InPageAd and AdSectionB → `banner` |

### Differences from the current site

- **Feature background.** The `feature` variant now carries AdSectionA's `bg-[#EEE]`.
- **Images.** The two sources differed by accident: AdPlaceholder used `CloudinaryImage` at 970×250 and 300×250, while InPageAd used a plain `<img loading=lazy>`. The `CloudinaryImage` version is kept; it applies the same `getImageAlt` fallback. The desktop/mobile swap at 540px is reproduced in CSS.
- **"Advertisement" eyebrow.** It was only styled in `type-a`, and used `font-['Gibson']`, which is never loaded. It is now styled for both variants with `font-secondary`.
- **Description position.** The description `<p>` sat inside the black `aspect-video` player box, where it was clipped and not readable. It now sits below the player.
- **Feature stage height.** In `type-a`, `scr-320:h-[332px]` beat `h-auto`, so the 1360:725 stage was 332px tall on desktop and the 480px player overflowed it. The `feature` variant now uses `scr-1024:h-auto`, so the aspect ratio applies as intended.
- **Dropped from `<video>`:** the duplicate `id="impact-vid_stacks_in_1360"`, empty ogg/webm `<source>`s and the fallback `<img src="">`.
- Iframes gained a `title` for accessibility.

### Caveats

- **AdSectionB crashes today.** It renders `<AdPlaceholder>` without `data`, so `props.data.componentData.adBlock` throws. It is used with no props in about 14 static templates (TravelGuidesStatic, StoryCategoryStatic, Magazines\*, directory lists, StoryTitleTemplate, AdviceDetail, …). Each should either pass real ad data or be removed when migrated.
- **Overlap with VideoEmbed.** `VideoEmbed` (media family) overlaps the video branch. It is not composed here, because its framed/responsive layouts don't match the ad player's 854px `aspect-video` box or the ad-specific `allow` lists.

## Not consolidated

- **`RangeBestAwards/awards-popup.vue`:** already a clean, prop-driven, presentational shell (Teleport, Esc, scroll lock, click-outside, close) with one source file. The CTA modals use a different mechanism (Preline `data-hs-overlay`), so there is no second consumer to justify a DS copy. It could be promoted to the design system as-is later.
- **`RangeBestAwards/awards-vote-popup.vue`:** voting business logic (preflight guard, HubSpot field mapping, confetti, returning-voter profile), out of scope for this consolidation. Its only shell is `awards-popup` (above).
- **`CTAPage/CTAPageStatic.vue`:** already covered by `FormPageLayout` plus `HubspotFormEmbed` (forms family): intro title and rich text, a form slot, then a full-width image. Its unscoped HubSpot CSS (leaks site-wide) matches the `CtaModalForm` skin and `HubspotFormEmbed`'s `contact` skin.
- **`PageSections/joinensemble/CTA.vue`:** dead code. Nothing imports anything under `PageSections/`, and it uses Bootstrap classes (`container`, `btn btn-primary`, `display-3`) that this Tailwind build doesn't have. It belongs to the joinensemble.com site.
- **`HomePage/Sections/{CtaSection,CtaSectionv2,CtaSectionv3,CtaSectionv4,AdSectionA,AdSectionB}.vue`:** not separate DS components. They are Contentful adapters (and add `section-structure` page spacing). Their presentational content is covered by `CtaBanner` and `AdSlot` as mapped above.
- **Overlap checks:**
  - `StickyCtaBar` has the same look as the `bar` variant, but it is viewport-fixed and toggles visibility, so it does not cover the static banner.
  - `CtaButton` is composed for every button, not re-implemented.

## Site bugs found

- All five `CallToActionModalForm*.vue` variants hard-code `#hs-scale-animation-modal` and `#hs-modal-form`; with several CTAs on a page, every trigger opens the first overlay and HubSpot renders into the first target.
- `AdvisorCallToActionModalForm.vue`: hidden fields are filled with a `setTimeout(1000)` from mount (race with form load).
- `CallToActionModalFormv3.vue`: per-field error messages are hidden entirely, so users never see validation errors.
- `CallToActionModalForm.vue` (v1): the ≤500px title rule is nested so it never matches.
- `CallToActionModalFormv4.vue`: `adding-left` typo, so its padding-left is never applied.
- v1/v2/v4/advisor modal form CSS is unscoped and leaks site-wide (e.g. `.hs-form-checkbox-display input`); `CtaSectionv3` / `v4` leak `.call-to-action-wrapper` and `.cta-title` (the latter collides with `ImageCard`).
- `CtaSectionv3.vue` and `AdPlaceholder.vue`: use `font-family: Gibson` / `font-['Gibson']`, which is never loaded (Typekit provides `canada-type-gibson`), so text falls back to sans-serif.
- `CtaSectionv4.vue`: imports `useUIstore` from `'../../../../Stores'`, which resolves to `resources/Stores` and does not exist; also uses an undeclared `isMobileBreakPoint`.
- `HomePage/Sections/AdSectionB.vue`: renders `<AdPlaceholder>` without `data`, so `props.data.componentData.adBlock` throws (used with no props in about 14 static templates).
- `AdPlaceholder.vue` (`type-a`): the description is clipped inside the `aspect-video` player box; `scr-320:h-[332px]` beats `h-auto`, so the desktop stage is 332px and the 480px player overflows; the `<video>` has a duplicate id, empty `<source>`s and an `<img src="">` fallback.
