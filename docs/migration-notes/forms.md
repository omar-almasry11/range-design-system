# Migration notes: forms

This family covers form primitives (text field, checkbox, select), the HubSpot form embed and its panel frames, the newsletter sign-up, the full form page layout, and the ruled promo link (grouped here because it lives with the story sign-up components, although it is not a form). All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file has been modified.

All new SFCs and stories compile cleanly through Vite + Tailwind, so every `@apply` token resolves. Styles and tokens are copied from the repo; story copy is generic placeholder text.

Tests (7 files):

```sh
npm test -- run src/components/__tests__/FormTextField.test.js
npm test -- run src/components/__tests__/FormCheckbox.test.js
npm test -- run src/components/__tests__/FormSelect.test.js
npm test -- run src/components/__tests__/HubspotFormEmbed.test.js
npm test -- run src/components/__tests__/NewsletterSignup.test.js
npm test -- run src/components/__tests__/RuledPromoLink.test.js
npm test -- run src/components/__tests__/FormPageLayout.test.js
```

`vitest.config.js` sets no environment, which is why `npm test` passes `--dom`.

### Current usage of the old components

| Source                                                           | Live usage                                                                                                                                                      |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TextInput.vue`                                                  | Imported by `GlobalSearch/GlobalSearch.vue`, but the only use is commented out, so it is effectively dead                                                       |
| `InputLabel.vue`, `InputError.vue`                               | Not imported anywhere, including `/dashboard` (`resources/js/dashboard/*`)                                                                                      |
| `Checkbox.vue`                                                   | Imported by `Newsletter/CTANewsletter.vue` and `CTAPage/CTAPageStatic.vue`, but never rendered                                                                  |
| `Common/Forms/Inputs/CheckboxInput.vue`                          | Used only by `design-system/FilterMultipleSelector.vue`                                                                                                         |
| `Common/Forms/Inputs/TextFieldInput.vue`                         | `ContactForm/ContactFormSection.vue` (reached only through the `dev-only-offers` template) and `HomePage/components/FooterTemplate.vue` (not imported anywhere) |
| `TextFieldInputDummy.vue`                                        | `AppFooter/SignUpContainer.vue`                                                                                                                                 |
| `PrelineInput/BasicDropDown.vue`, `Buttons/RedirectDropdown.vue` | Not imported anywhere                                                                                                                                           |

## FormTextField

### Files

- `design-system/FormTextField.vue`
- `design-system/FormTextField.stories.ts`
- `design-system/__tests__/FormTextField.test.js`

### Replaces

- `Common/Forms/Inputs/TextFieldInput.vue`
- `TextInput.vue`
- `InputLabel.vue`
- `InputError.vue`
- The field role of `Common/Forms/Inputs/TextFieldInputDummy.vue` (the dummy's "submitted" underline now lives in `NewsletterSignup`).

### Props / variants

- `variant: 'default' | 'inverted'`: black underline, or white underline and text for dark backgrounds.
- `modelValue` (`v-model`), `placeholder`, `type` (`text | email | tel | search | url`).
- `label`: optional visible label. Without it, the placeholder becomes the `aria-label`.
- `error`: message rendered with `role="alert"`. Also sets `aria-invalid` and `aria-describedby` and turns the underline to the error colour.
- `buttonText`: inline trailing text button. It emits `buttonClick`, and so does Enter in the input. Replaces the `withButton` + `buttonText` pair.
- `id`, `name`, `autocomplete`, `required`, `disabled`.

### Mapping from the old components

| Old                                          | New                                                                              |
| -------------------------------------------- | -------------------------------------------------------------------------------- |
| `TextFieldInput` `placeholder`               | `placeholder` (1:1)                                                              |
| `TextFieldInput` `inverted`                  | `variant="inverted"`                                                             |
| `TextFieldInput` `withButton` + `buttonText` | `buttonText`                                                                     |
| `TextFieldInput` `@buttonClicked`            | `@buttonClick`                                                                   |
| `TextInput` (Breeze)                         | `v-model`                                                                        |
| `InputLabel`                                 | `label`                                                                          |
| `InputError`                                 | `error` (uses the `text-error` token, matching `StyleGuide/FormsStyleGuide.vue`) |

`TextFieldInput` classes are copied exactly: `border-b-2 py-1` row, `text-heading-4` Gibson input, `caption-text-2` uppercase button with `tracking-[2.88px]`. The default placeholder is black, as the Tailwind `placeholder-black` utility made it. The inverted placeholder is `neutral-500`, which is what the global `input::placeholder` rule gave it.

### Differences from the current site

- `TextInput`'s Breeze styling (gray/indigo) is deliberately not carried over because it is off-brand. Its `autofocus` behaviour is not reproduced; use a native `autofocus` attribute through attrs if needed.
- **Hover fix.** The source button had no colour set, so the global `button:hover` (white text) made the default-variant button disappear on hover. It is now pinned to `text-primary`.
- **Accessible name.** The source input had no label or accessible name. It now falls back to the placeholder.

### Caveats

- The global `input` rule in `_elements.css` forces `!p-0 !m-0`, so the `px-2 py-1 mr-3` on the input is overridden. This was already true of the source.

## FormCheckbox

### Files

- `design-system/FormCheckbox.vue`
- `design-system/FormCheckbox.stories.ts`
- `design-system/__tests__/FormCheckbox.test.js`

### Replaces

- `Common/Forms/Inputs/CheckboxInput.vue`
- `Checkbox.vue`

### Props / variants

- `label`, or the default slot for rich labels such as consent text with links.
- `modelValue: boolean | unknown[]` together with `value`: supports a single toggle or array/group binding (the Breeze `Checkbox` behaviour).
- `id`, `name`, `disabled`, `required`.

### Mapping from the old components

- `CheckboxInput`: `label`, `modelValue` and `id` map 1:1. The visuals are copied exactly, including the 16px box, `neutral-300` border, `checked:bg-primary` and the dark-mode tick SVG.
- `Checkbox` (Breeze): `checked` / `update:checked` become `v-model` / `update:modelValue`. Array mode is preserved.

### Differences from the current site

- The id is now a module-level counter instead of `Math.random()`, which made ids unstable between renders.

### Caveats

- `design-system/FilterMultipleSelector.vue` still imports the site `CheckboxInput`. Swapping it to `FormCheckbox` is a one-line follow-up.

## FormSelect

### Files

- `design-system/FormSelect.vue`
- `design-system/FormSelect.stories.ts`
- `design-system/__tests__/FormSelect.test.js`

### Replaces

- `Buttons/RedirectDropdown.vue` and `PrelineInput/BasicDropDown.vue` (both unused today).
- Generalises the select look that the HubSpot quote and nomination skins draw.

### Props / variants

- `options: FormSelectOption[]` (exported type `{ value, label, disabled? }`), `modelValue`.
- `placeholder`: an empty-valued first option, greyed out while selected.
- `label`, `error`.
- `variant: 'default' | 'inverted'`.
- `id`, `name`, `disabled`, `required`.
- Emits `update:modelValue` and `change(value, option)`.

### Mapping from the old components

- **RedirectDropdown:**
  - `options` ← `links.map(l => ({ value: l.fields.slug, label: l.fields.name }))`
  - `defaultText` → `placeholder`; `label` → `label`.
  - The id defaulted to `${id}-redirect-dropdown`, so pass `id` explicitly.
  - Navigation stays with the consumer: ``@change="slug => router.visit(`/${baseURL}${slug}`)"``.
- **BasicDropDown:** `data[]` (`{ id, label, selected }`) maps to `options` and `modelValue`. The `setSelectedItem` event becomes `change`.

Styling is the 2px `border-primary` underline, 38px height and `pb-sp-sm`, the same as the quote form's HubSpot selects. The chevron SVG comes from the awards form.

### Differences from the current site

- This is a native `<select>`, not a reproduction of BasicDropDown's Preline custom listbox. BasicDropDown had a hard-coded "Actions" label and mutated its props, so it reads as an abandoned prototype.

### Caveats

- RedirectDropdown's `.redirect-dropdown*` classes had no CSS anywhere, so there was no look to preserve.

## HubspotFormEmbed

### Files

- `design-system/HubspotFormEmbed.vue`
- `design-system/HubspotFormEmbed.stories.ts`
- `design-system/HubspotFormEmbed.fixtures.ts` (static HubSpot-shaped markup for the stories)
- `design-system/__tests__/HubspotFormEmbed.test.js` (also covers `FormPanel`)

### Replaces

The HubSpot loading code and field-skin CSS duplicated across:

- `HotelDetails/Components/GetYourQuoute/GetYourQuouteForm.vue`
- `OffersPage/components/GetYourQuoteForm.vue`
- `StaticPages/ContactUsPage.vue`
- `Newsletter/CTANewsletter.vue`
- `AppFooter/SignUpContainer.vue`
- The presentational CSS of `RangeBestAwards/awards-nomination-form.vue`

### Props / variants

- `portalId` (default `'45008460'`), `formId`.
- `targetId`: a unique id is generated by default.
- `skin: 'quote' | 'contact' | 'labelled' | 'none'`.
- `lazy`: IntersectionObserver with a 400px rootMargin (from the footer).
- `pageUrlField`: hidden field filled with `window.location.href`.
- Emits `ready(formEl)` and `submitted(...args)`. Exposes `reset()` and `isSubmitted`.
- When `formId` is empty it loads nothing and renders the default slot. Stories and tests use this.

### Mapping from the old components

- It calls `mainStore.setHubspotFormConfig({ portalId, formId, targetNode: '#id', onFormReady, onFormSubmitted })` exactly as the sources do. The store's shared email-placeholder logic and `.submit-attempted` setup still run.
- Skin sources:
  - `quote` copies `#offerQuote` (the GetYourQuote forms) verbatim.
  - `contact` copies `#contactUsForm`, with the nested CSS flattened. The `#message-<formId>` textarea rule is generalised to `textarea.hs-input`.
  - `labelled` copies `#awardsNominationForm`, including the `.is-required-only` hook from `awards-nomination-form-errors.ts`. `#020617` becomes `var(--color-primary)` and `#4f4f4f` becomes `var(--color-neutral-600)`.
- Page URL: pass `pageUrlField="b2c_form_submission_url"` where the quote forms set `#b2c_form_submission_url-<formId>`.

### Differences from the current site

- **Class-anchored rules.** Rules are anchored on `.hubspot-form-embed.hubspot-form-embed--<skin>` instead of fixed ids. This fixes the duplicate `#offerQuote` ids when two quote forms share a page, and stops the unscoped `.get-your-quote-form-container` override in ContactUsPage from leaking into quote cards once that chunk has loaded.
- **Page URL timing.** The quote forms set the field after a blind 1000ms `setTimeout`. The embed fills `input[name="b2c_form_submission_url"]` inside `onFormReady` and dispatches `input` / `change`.
- **Submitted state is per instance.** The sources read the global `mainStore.getHubspotFormSubmitted`, so any form submitted on the page flipped every listener. `reset()` still calls `setHubspotFormSubmitted(false)` as the footer did.
- **Specificity** is now a doubled class instead of an id. Rules that need to beat HubSpot's own stylesheet still use the sources' `!important` declarations.

### Caveats

- Awards-only business logic stays in the site component: country to payment-link filtering, the error observer and the submit watchdog. Hook them up through `@ready` and the `FormPanel` `#after` slot.
- The awards rule `label[id^='label-select_your_product'] span { font-size: 18px }` is form-specific and is not carried over.
- `design-system/CtaModalForm.vue` (cta-modals-ads family) composes `HubspotFormEmbed` with `skin="none"`, `portal-id`, `form-id`, `target-id`, `@ready` and `@submitted`. Keep that API stable.

## FormPanel

### Files

- `design-system/FormPanel.vue`
- `design-system/FormPanel.stories.ts`
- Tested in `design-system/__tests__/HubspotFormEmbed.test.js`.

### Replaces

- The frames of `HotelDetails/Components/GetYourQuoute/GetYourQuouteForm.vue` and `OffersPage/components/GetYourQuoteForm.vue` (byte-identical apart from formatting).
- The bordered form boxes in `StaticPages/ContactUsPage.vue` and `Newsletter/CTANewsletter.vue`.
- The section shell of `RangeBestAwards/awards-nomination-form.vue`.
- The field card of `ContactForm/ContactFormSection.vue`.

### Props / variants

- `variant: 'quote' | 'panel' | 'section'`.
- `title`, `subtitle`, `headingLevel` (`h2 | h3`).
- All the `HubspotFormEmbed` props: `portalId`, `formId`, `targetId`, `lazy`, `pageUrlField`, and `skin`, which defaults per variant: `quote` → `quote`, `panel` → `contact`, `section` → `labelled`.
- Default slot: your own fields (with `skin="none"`) or preview markup. `#after` slot: messages under the form.
- Emits `ready` and `submitted`. Exposes `reset()`.

### Mapping from the old components

| Source                     | New usage                                                                                                                                                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GetYourQuote (both copies) | `<FormPanel title="Get your Quote" form-id="dd458464-9ea8-4221-ade8-26848ec98305" page-url-field="b2c_form_submission_url" />` (`variant` defaults to `quote`; the unused `data` prop is dropped)                                      |
| ContactUsPage              | `<FormPanel variant="panel" form-id="69e7051e-58f9-43f3-9753-b539a6a53721" />`                                                                                                                                                         |
| CTANewsletter              | `<FormPanel variant="panel" form-id="e4d54371-f6b1-4a18-8669-ad6057ae09a0" skin="contact" />` (its own skin rules were all commented out, so it rendered HubSpot defaults; use `skin="none"` for strict fidelity)                      |
| awards-nomination-form     | `<FormPanel id="awards-nomination-form" variant="section" :title="componentData.title" :subtitle="componentData.subTitle" form-id="7dccb716-45ff-42d5-999c-a74cb96e680c" @ready="…">`, with the stalled `<p role="alert">` in `#after` |
| ContactFormSection card    | `<FormPanel variant="panel" title="Please fill out your details" heading-level="h3" skin="none">` holding `FormTextField`s and a `CtaButton full-width` (see the PanelWithCustomFields story)                                          |

For the awards form, the `id` falls through to the root, and `scroll-mt-[100px] scr-768:scroll-mt-[140px]` is kept.

### Differences from the current site

- The GetYourQuote card CSS is converted to tokens: `p-sp-xl`, `gap-sp-xl`, `rounded-brd-m`, `text-heading-2` Fields. The ≤1023px rules become `max-scr-1024:` with 40px / `px-sp-l`.
- **Panel radius.** Was `rounded-2xl` (16px) on ContactUs/CTANewsletter and `rounded-[20px]` on ContactFormSection and the quote card. All now use the `brd-m` token (20px).

### Caveats

- The `quote` and `section` frames keep the sources' fixed Fields/Gibson sizes. The section title's 36px has no token.
- HotelDetailsGetYourQuoteSection's two-column grid (amenities card plus form) is not part of `FormPanel`; see Not consolidated.

## NewsletterSignup

### Files

- `design-system/NewsletterSignup.vue`
- `design-system/NewsletterSignup.stories.ts`
- `design-system/__tests__/NewsletterSignup.test.js`

### Replaces

- `AppFooter/SignUpContainer.vue`
- `Common/Forms/Inputs/TextFieldInputDummy.vue`
- The static footer sign-up row in the unused `HomePage/components/FooterTemplate.vue`.

### Props / variants

- `variant: 'footer' | 'inline'`: white on the dark footer, or primary ink on light surfaces.
- `title`: HTML, so it can carry a `<br />`. There is also a `#title` slot.
- `portalId`, `formId`, `targetId`.
- `lazy`: default `true`, as in the footer.
- `resetLabel`: screen-reader text for the reset control.
- Default slot: preview markup when there is no `formId`.
- Emits `ready` and `submitted`. Exposes `reset()`.

### Mapping from the old components

- **SignUpContainer:** `<NewsletterSignup title="Never miss out: sign up <br />for newsletters from Range" form-id="e4d54371-f6b1-4a18-8669-ad6057ae09a0" target-id="newsLetterForm" />`.
- **Layout** is copied exactly: `flex-col items-start gap-sp-l`, and `flex-row items-center` from 1024px. Title `heading-text-3` (Fields). Form column `max-w-[360px]`, with a 38px target that shrinks to 7px after submit; the dummy underline is 38px high with a 9px top margin.

### Differences from the current site

- **Scoped styling.** The HubSpot email-and-inline-submit skin was global CSS in `src/css/_forms.css` (`footer #newsLetterForm …`) plus SignUpContainer's styles. It is now scoped under the component with `:deep()` and themed through a `--newsletter-ink` variable.
- **Conflicting source rules.** `_forms.css` sets consent text to `.8rem` and margin-bottom 1rem. The scoped `.7rem` / 1.5rem rules in SignUpContainer never matched HubSpot DOM. The rules that actually applied (`.8rem`, `top:45px`) are kept.
- The submitted state is per instance, as described under `HubspotFormEmbed`.

### Caveats

- The post-submit reset button is still visually empty; its X icon was commented out in the source. It now has a screen-reader label. Consider showing an icon.
- The `inline` variant has no live source. It is the same form re-inked for light surfaces.

## RuledPromoLink

### Files

- `design-system/RuledPromoLink.vue`
- `design-system/RuledPromoLink.stories.ts` (`Components/Content/RuledPromoLink`)
- `design-system/__tests__/RuledPromoLink.test.js`

### Replaces

- `Story/components/SignUpForContent.vue`
- `Story/Sections/NewsletterSignUpForm.vue`
- The ruled wrappers in `Listicles/ListiclesTemplate.vue` and `Listicles/components/listiclesListicleFeaturedStory.vue`, which all wrap SignUpForContent in `BetweenLinesDivider` at `max-w-[1128px]`.

### Props / variants

- `title`, `href` (default `'#'`), `image`, `imageAlt`, `headingLevel` (`h2 | h3`).

### Mapping from the old components

| Source                  | Mapping                                                                                                                                |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| NewsletterSignUpForm    | `image = componentData.imageUrl`, `title = componentData.description`. Add `href`; the source never passed `url`, so the link was `#`. |
| Listicle featured story | `title = componentData.title`, `image = featuredStories[0].cardImage`, `href = '/stories/' + featuredStories[0].slug`                  |

Copied exactly: the BetweenLinesDivider rule and paddings (`p-sp-l scr-320:px-sp-m scr-1024:px-sp-4xl`, `border-y border-primary`), the HomePage `section-structure` spacing, the 139px thumbnail, the `heading-text-2` title and the 64px lucide `ArrowRight`.

### Differences from the current site

- The source used three separate `<a>` tags to the same URL; there is now one link.
- The thumbnail now uses `CloudinaryImage` with `sizes="139px"`. DisplayPicture's default was `76vw`, which over-downloaded.
- The listicle usages wrapped without `section-structure` spacing, so they will gain the section's bottom margin and side padding.

### Caveats

- `ListiclesTemplate` passes a non-existent `sectionData` prop, so today it renders SignUpForContent's lorem defaults. That bug becomes visible once migrated.
- This is not a form; it is grouped here only because of where the source components live.

## FormPageLayout

### Files

- `design-system/FormPageLayout.vue`
- `design-system/FormPageLayout.stories.ts`
- `design-system/__tests__/FormPageLayout.test.js`

### Replaces

- The page layouts of `StaticPages/ContactUsPage.vue` and `Newsletter/CTANewsletter.vue`.

### Props / variants

- `layout: 'split' | 'stacked'`.
- `title` (HTML), `titleTag` (`h1 | h2`), `descriptionHtml`, `image`, `imageAlt`.
- Default slot: the form, normally `<FormPanel variant="panel">`.

### Mapping from the old components

- **ContactUsPage:** `layout="split"`, `title = componentData.title`, `descriptionHtml = documentToHtmlString(componentData.description)`, `image = componentData.imageUrl`. It reproduces the 10rem header spacer, the inner row's `mt-12` (now `mt-sp-xl`), `max-w-[1360px]`, the intro capped at 623px and centred, `pb-sp-3xl`, and the image at `px-sp-3xl max-w-scr-1440`.
- **CTANewsletter:** `layout="stacked"`, `titleTag="h2"`. It reproduces what actually renders: a broken `</div>` puts the form outside the flex row, so the order is intro, form (50% from 1201px), then image with `pt-10 pb-sp-l`. The 7.875rem offset becomes `pt-sp-hd`. Switch to `split` if the intent was side-by-side.
- The title and description inline the global `display-text-3` and `body-text-3` styles. Description `<p>` elements get `my-sp-m whitespace-pre-line`.

### Differences from the current site

- **Dropped:**
  - Breadcrumbs: `Story/components/Breadcrumbs.vue` is hard-coded `display:none`, so both sources rendered nothing.
  - CTANewsletter's ≤1200px `.display-text-3 { font-size: 3rem }`, a global leak.
  - The `[&_b]:bold-style` class, which is not defined anywhere.
  - A stray `console.log`.
- The image uses `CloudinaryImage`; the sources used a raw `<img alt="">`.

### Caveats

- Rich-text conversion stays with the caller, which keeps the component decoupled from Contentful.

## Not consolidated

- **`HotelDetails/Sections/HotelDetailsGetYourQuoteSection.vue`:** a one-off two-column layout. It is already composed of a DS component (`ExclusiveAmenitiesCard`) plus the quote form, which becomes `FormPanel variant="quote"`. The grid is not repeated elsewhere: the offer sections place the form in their own layouts.
- **`ContactForm/ContactFormSection.vue` (layout part):** a non-functional mock with no submit handler, reached only through the `dev-only-offers` template. Its field card is covered by `FormPanel variant="panel"` + `FormTextField` + `CtaButton` (the PanelWithCustomFields story). Its two-column summary layout uses different typography from `FormPageLayout` and is not forced into it.
- **`RangeBestAwards/awards-nomination-form.vue` (behaviour):** its payment-option filtering, error observer and submit watchdog are business logic specific to that form. Only the presentation moved, to the `FormPanel` `section` frame and the `labelled` skin.
- **`StyleGuide/FormsStyleGuide.vue`:** a style-guide page, not a component. Its intended look (underline field, `text-error` / `text-success` messages) is followed by `FormTextField` and `FormSelect`.
- **Breeze styling of `TextInput.vue` / `Checkbox.vue`:** the gray/indigo classes and dark-mode rings are off-brand leftovers and are deliberately not reproduced. Only their behaviour (v-model, array checkbox) is folded in.
- **Possible follow-ups:**
  - Point `design-system/FilterMultipleSelector.vue` at `FormCheckbox`.
  - Remove the unused `Checkbox` and `TextInput` imports in `CTANewsletter.vue`, `CTAPageStatic.vue` and `GlobalSearch.vue`.
  - Delete `InputLabel.vue`, `InputError.vue`, `BasicDropDown.vue`, `RedirectDropdown.vue` and `HomePage/components/FooterTemplate.vue` once confirmed dead.

## Site bugs found

- `Common/Forms/Inputs/TextFieldInput.vue`: the trailing button has no colour, so the global `button:hover` (white text) makes it disappear on hover; the input has no label or accessible name.
- `Common/Forms/Inputs/CheckboxInput.vue`: ids come from `Math.random()` and are unstable between renders.
- GetYourQuote forms: duplicate `#offerQuote` ids when two quote forms share a page; the page-URL field is filled after a blind 1000ms `setTimeout`.
- `StaticPages/ContactUsPage.vue`: an unscoped `.get-your-quote-form-container` override leaks into quote cards once that chunk has loaded.
- HubSpot forms read the global `mainStore.getHubspotFormSubmitted`, so submitting any form flips every listener on the page.
- `Newsletter/CTANewsletter.vue`: a broken `</div>` puts the form outside the flex row; a ≤1200px `.display-text-3 { font-size: 3rem }` rule leaks globally; uses the undefined `[&_b]:bold-style` class; stray `console.log`.
- `AppFooter/SignUpContainer.vue`: scoped `.7rem` / 1.5rem consent rules never match HubSpot DOM; the post-submit reset button is visually empty.
- `Story/Sections/NewsletterSignUpForm.vue`: never passes `url`, so the link is `#`.
- `Story/components/SignUpForContent.vue`: three separate `<a>` tags to the same URL.
- `Listicles/ListiclesTemplate.vue`: passes a non-existent `sectionData` prop, so `SignUpForContent` renders its lorem defaults.
- `PrelineInput/BasicDropDown.vue`: hard-coded "Actions" label and mutates its props.
