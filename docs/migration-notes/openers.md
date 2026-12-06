# Migration notes: article openers and profile bios

This family covers the opener at the top of story, listicle and offer detail pages, and the profile bio block used on author, advisor and "Our Insider" sections. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file has been modified. Every class, token and spacing value is copied from the existing site components; story copy is generic placeholder text.

How these relate to other new components:

- `ArticleOpener` uses `EditorialTitle` (editorial-titles family, which replaces StoryTitle and OffersOpenerTitle) for its title, eyebrow, standfirst, byline and partner mark instead of repeating that markup.
- The advice and advisor listing openers are covered by `ListingPageHero` (list-heroes family), so there is no separate listing opener component. Those sources are listed under Not consolidated, with the offset gaps `ListingPageHero` would need to close to cover them exactly.

Each test file starts with `// @vitest-environment happy-dom`, because the root `vitest.config.js` sets no DOM environment.

Tests:

```sh
npm test -- run src/components/__tests__/ArticleOpener.test.js
npm test -- run src/components/__tests__/ProfileBio.test.js
```

## ArticleOpener

### Files

- `design-system/ArticleOpener.vue`
- `design-system/ArticleOpener.stories.ts` (`Components/Openers/ArticleOpener`)
- `design-system/__tests__/ArticleOpener.test.js`

Composes `EditorialTitle` (story / offer), `ImageGallery`, `ShareBar` and `Common/DisplayPicture`.

### Replaces

- `Story/Sections/StoriesStoryOpener.vue`
- `Listicles/components/listiclesListicleStoryOpener.vue`
- `OffersPage/Sections/OffersOfferDetailOpener.vue`
- The non-offer branch of `Story/Sections/StoriesStoryFullWidthImage.vue` as used inside the two story openers. The image box uses the same section spacing and the same `scr-1024:max-w-[75%]` cap, and wraps `Common/DisplayPicture`.

### Props / variants

- `variant: 'story' | 'listicle' | 'offer'`, default `story`:
  - `story`: renders a `ShareBar` after the content. Bottom margin `mb-sp-2xl` / `scr-1024:mb-sp-4xl`.
  - `listicle`: no `ShareBar`, `mb-sp-l`, and a 64px row gap at every width.
  - `offer`: the root carries the `body-container` class. Padding is 16px on mobile and 0 on desktop, with a 96px bottom margin on desktop. Below the title it renders an `ImageGallery`.
- `title` (HTML), `eyebrow` (HTML), `description` (HTML), `titleMaxWidth` (EditorialTitle defaults: 860px story / 856px offer).
- `authors: ArticleOpenerAuthor[]` (`{ name, href? }`, i.e. `EditorialTitleAuthor`), `date`, `partnerName`.
- `image`, `imageAlt`, `imageCaption`, `imageCredits`: the lead image for `story` / `listicle`.
- `images: GalleryImage[]` and `galleryLabel` (`offer` only). If `images` is empty, the offer falls back to `[{ url: image, alt: imageAlt }]`.
- Slot `breadcrumbs`:
  - `story` / `listicle`: sits in a desktop-only band 10rem tall. The band is always rendered because its height is the page's real top offset.
  - `offer`: the first child of the inner column, rendered only when the slot is filled.

### Mapping from the old components

**Story** (`data` = section wrapper, `content` = page fields):

| Prop                                                | Source                                                                                                                          |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `title`                                             | `data.componentData.title`                                                                                                      |
| `eyebrow`                                           | `data.componentData.topTitle`                                                                                                   |
| `description`                                       | `documentToHtmlString(componentData.description)`, falling back to `componentData.subTitle`                                     |
| `titleMaxWidth`                                     | `componentData.storyTitleWidth ? storyTitleWidth + 'px' : undefined`                                                            |
| `authors`                                           | `[content.author, content.secondAuthor].filter(Boolean).map(a => ({ name: a.fields.name, href: '/authors/' + a.fields.slug }))` |
| `date`                                              | `publishedUpdatedInfo` rich text with its `<p>` wrapper stripped, else `entryInfo.updatedAt` formatted as "Month D, YYYY"       |
| `partnerName`                                       | `content.partnerIntegratedContent ? content.partnerName : ''`                                                                   |
| `image`, `imageAlt`, `imageCaption`, `imageCredits` | `componentData.imageUrl`, `imageAlt`, `imageCaption`, `imageCredits`                                                            |
| `#breadcrumbs`                                      | `content.breadCrumbs` rendered through `BreadcrumbTrail`                                                                        |

**Listicle:** same mapping as story, with `variant="listicle"`.

**Offer:** `title` ← `componentData.title`, `eyebrow` ← `componentData.topTitle`, `image` ← `componentData.imageUrl`, `imageAlt` ← `componentData.cardImageAlt`. Breadcrumbs are Home / Offers.

Spacing reproduced exactly:

- Story: above 1024px, 64px plus a 160px band above the title (in the source, an empty `scr-1024:mt-sp-2xl` spacer div followed by a `height:10rem` breadcrumbs wrapper). Gutters are 0.5rem, rising to 1rem from 1024px.
- Listicle: the band has `mt 2rem`, then a 64px gap.
- Offer: `pt-sp-l` on mobile, `mt-sp-hd + pt-sp-2xl` on desktop.

### Differences from the current site

- The source `.sm-icons` negative margins and the story `.breadcrumbs-wrapper` desktop margin were nested under `.story-title-inner`, but those elements sit outside it, so the rules never applied. They are dropped; rendered output is unchanged.
- **One less gap for stories without a topTitle.** StoryTitle's `topTitle` defaulted to `' '`, which rendered an empty `<label>` that still took a 32/64px flex gap. The eyebrow now renders only when it is non-blank (`EditorialTitle` behaviour).
- The eyebrow `<label>` is now a `<p>`. The byline `|` separator is omitted when there is no date, and the source's two hard-coded author slots are generalised to an array (all `EditorialTitle` behaviour).
- The offer eyebrow `<p>` used to render even when empty, taking a 16px gap. It now renders only when set.
- The source's `max-width:1024px` hide and `scr-1024` spacer overlapped at exactly 1024px. Both are folded into a single band shown only from 1025px.
- The listicle's 64px title rhythm (the source used `gap-sp-2xl` at all widths) is enforced by overriding `EditorialTitle`'s story gap (32px below 768px) via `:deep(.editorial-title)`.
- The offer opener's placeholder defaults ("Kivotos Mykonos", "MYKONOS, GREECE") are removed.

### Caveats

- `StoriesStoryFullWidthImage` used `usePage().url.startsWith('/offers/')` to switch to an offer image layout (107px insets). No opener uses that branch, so it is not reproduced here (`EditorialFigure` `inset` covers it; see the media notes).
- Both source Breadcrumbs components have an inline `display:none`, so live pages show no crumbs, only the spacing. Filling the slot will make crumbs visible.
- Rich-text to HTML conversion and date formatting stay with the caller.

## ProfileBio

### Files

- `design-system/ProfileBio.vue`
- `design-system/ProfileBio.stories.ts` (`Components/Openers/ProfileBio`)
- `design-system/__tests__/ProfileBio.test.js`

Composes `Common/CloudinaryImage`, `Story/components/BetweenLinesDivider` (`insider`) and `SocialFollowLinks` (author socials).

### Replaces

- `AuthorPage/Sections/AuthorOpener.vue`
- `AuthorPage/Components/AuthorDetails.vue`
- `AuthorPage/Components/AuthorBio.vue`
- `FindAnAdvisorPage/Sections/FindAnAdvisorDetailOpenerBio.vue`
- `Story/Sections/StoriesStoryInsiderBio.vue` (also mapped as `listicles-listicle-insider-bio`)

### Props / variants

- `variant: 'author' | 'advisor' | 'insider'`, default `author`:
  - `author`: a 290px round portrait, name (`heading-text-2`), location (`caption-text-2`, uppercase, tracking 2.88px), and social links. Below that, an About block (`subtitle-text-2` heading, `body-text-3` body). Stacks on mobile and becomes a row from 1024px.
  - `advisor`: a full-width banner with a zoom crop below 900px and 670px. Under it, a 270px greyscale portrait overlapping the banner by -100px, the name, an organisation line (500 weight) and a location line on its own row (400 weight), with the mobile sizes at ≤670px. An `actions` slot sits on the right.
  - `insider`: the "Our Insider" block between rules: a 290px portrait, an eyebrow, the name in `heading-text-1`, and a `subtitle-text-3` description.
- `name` (HTML), `image`, `imageAlt` (defaults to the name), `eyebrow` (defaults to "Our Insider" for `insider`), `organization`, `location`, `description` (HTML), `aboutHeading` (default "About").
- `socialLinks: ProfileBioSocialLink[]` (`{ platform: SocialNetwork, href }`; `author` only).
- `bannerImage`, `bannerAlt` (default "Range Banner Image").
- `headingLevel`: defaults to h1, or h2 for `insider`.
- Slots: `breadcrumbs` (`author`, `advisor`) and `actions` (`advisor`).

### Mapping from the old components

**Author** (`componentData`):

| Prop          | Source                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| `name`        | `authorName`                                                                                                 |
| `image`       | `imageUrl`                                                                                                   |
| `location`    | `authorLocation`                                                                                             |
| `description` | `documentToHtmlString(description)`                                                                          |
| `socialLinks` | `[x && { platform: 'x', href: x }, instagram && { platform: 'instagram', href: instagram }].filter(Boolean)` |
| breadcrumbs   | Home / Author / name                                                                                         |

**Advisor** (`componentData.advisor`):

| Prop           | Source                                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------------------- |
| `name`         | `first_name + ' ' + last_name`                                                                             |
| `image`        | `'https://portal.ensembletravel.com/' + profile_pic`                                                       |
| `bannerImage`  | `'https://portal.ensembletravel.com/' + banner_image`                                                      |
| `organization` | `account_name`                                                                                             |
| `location`     | `state + ', ' + country`                                                                                   |
| `#actions`     | `AdvisorCallToActionModalForm` ("Connect with me", "Book your dream trip today"), or the DS `CtaModalForm` |
| `description`  | leave empty to match the source opener                                                                     |

**Insider** (`componentData`): `name` ← `insiderName`, `image` ← `imageUrl`, `description` ← `documentToHtmlString(description)`, falling back to `subTitle`.

### Differences from the current site

**Author:**

- The `w-[1128px]` fixed widths (which overflow on phones) are now `w-full max-w-[1128px]`.
- The portrait was a CSS background-image `div` with an `alt` attribute (which does nothing on a div). It is now a `CloudinaryImage` `<img>` with `object-cover` and a real alt.
- Links nested inside `<button>` (invalid HTML) are now `SocialFollowLinks` anchors: visually the same 48px neutral-200 circle with black hover, with `rel="noopener noreferrer"` and accessible names.
- The location `<h2>` is now a `<p>`. The About body `<p v-html>` is now a `<div>`, because the rich text has its own `<p>` tags.
- The `console.log` debugging is dropped.

**Advisor:**

- The banner container now has `overflow-hidden`. The source's 150% / 200% banner widths overflowed sideways.
- The company `<h2>` is now a `<p>`.
- The breadcrumb inset (pl 1rem / 4rem at 1148px / 4.5rem at 1440px) is kept.

**Insider:**

- The name `<h6>` is now `<h2>` by default; `headingLevel` overrides it.
- The description `<p v-html>` is now a `<div>`, keeping the `:deep(p)` margins.
- The source's `div.insider-description` rule never matched (the element was a `<p>`), so it is dropped.

### Caveats

- **Author portrait fallback.** The source falls back to a stock Contentful image (`bw_1.png`). The DS component shows a neutral-200 circle instead. Pass the old URL as `image` to keep it.
- **Advisor About block.** Passing `description` renders an About block styled like the top of `FindAnAdvisorBioDescription`, an option for pages that want it. The rest of that section is not covered (see Not consolidated).
- **Advisor CSS leaks.** The source advisor CSS was unscoped and leaked globally: `.body-text-3 { font-size: 20px }` and `.banner-bio-pic-container img { width: 100% }`. These are not reproduced. Pages that relied on them by accident will look different once the advisor opener is migrated.

## Not consolidated

- **`AdvicePage/Sections/AdvicesAdviceHeader.vue`, `FindAnAdvisorPage/Sections/FindAnAdvisorOpener.vue`, `AdvicePage/Sections/AdviceListOpener.vue` (heading part), `AdvicePage/Sections/AdvicesAdviceFeaturedHeroStory.vue`:** already covered by `ListingPageHero`. Each is a left-aligned `subtitle-text-1` h1, a `subtitle-text-3` standfirst, and a hidden breadcrumb with a desktop top offset; AdviceListOpener's `ImageCardGrid` goes in `ListingPageHero`'s default slot. Gaps to close in `ListingPageHero` for pixel parity:
  - **Desktop top offset:**
    - AdvicesAdviceHeader: 114px (`mt-sp-hd`, pt forced to 0).
    - FindAnAdvisorOpener: 178px (`mt-sp-hd + pt-sp-2xl`), plus `pt-6` on mobile.
    - AdvicesAdviceFeaturedHeroStory: 178px.
    - AdviceListOpener: 224px, which equals `ListingPageHero` `offset="lg"`.
    - `ListingPageHero`'s `sm` (131px) and `md` (200px) presets match none of the others.
  - **Title-to-standfirst gap:** the sources use `gap-sp-l` (32px); `ListingPageHero` uses `pt-sp-s` (8px).
  - **Bottom margins:**
    - AdvicesAdviceHeader: 2rem.
    - AdvicesAdviceFeaturedHeroStory: 0.5rem, plus a 48px margin under the standfirst, which always renders.
    - FindAnAdvisorOpener: 0 below 640px, 96px on desktop.
    - AdviceListOpener: the `section-structure` margins.
  - **AdviceListOpener's title is an `<h2>`** (via SectionTitle), so the /advice page has no h1. Migrating to `ListingPageHero` (h1) fixes that.
  - AdvicesAdviceHeader's placeholder defaults ("Cruise Tips", "Lorem ipsum…") should be dropped.
- **`AdvicePage/Sections/AdviceDetailOpener.vue`:** dead code. Nothing imports it and it is not in `MainComponentsMap`. Its breadcrumbs are `#` placeholders.
- **`OffersPage/Sections/OffersOfferDetailOfferIntro.vue`:** a static mock with hard-coded lorem ipsum, prices and a celebrity-x-cruises logo, only used by the `OffersDetailPageTemplate` template page (not in `MainComponentsMap`). It is also an intro/pricing block with a quote form, not an opener.
- **`Listicles/components/listiclesListicleFeaturedStory.vue`:** already covered by `RuledPromoLink` (forms family): a 139px thumbnail, title and 64px arrow link between rules, with `href` ← `'/stories/' + featuredStories[0].slug`, `image` ← `featuredStories[0].cardImage`, `title` ← `componentData.title`. It is a teaser, not an opener.
- **`FindAnAdvisorPage/Sections/FindAnAdvisorBioDescription.vue`:** too different, and not an opener. It is the advisor profile body: About, languages, business hours, destination badges, a specialisation icon grid built from a 17-case icon map, and certifications with show more/less. Only its About heading and body overlap; `ProfileBio`'s About block can render those. The rest should become its own advisor-profile component.
- **Breadcrumbs and section titles** (`Story/Breadcrumbs.vue`, `Story/components/Breadcrumbs.vue`, `SectionTitle`, `SectionTitleH1`, `StoryTitle`, `OffersOpenerTitle`) are covered in the editorial-titles notes. Both openers take breadcrumbs through a slot.

## Site bugs found

- `Story/Sections/StoriesStoryOpener.vue`: `.sm-icons` negative margins and `.breadcrumbs-wrapper` desktop margin are nested under `.story-title-inner` but target elements outside it, so they never apply; the `max-width:1024px` hide and `scr-1024` spacer overlap at exactly 1024px.
- `OffersPage/Sections/OffersOfferDetailOpener.vue`: placeholder defaults ("Kivotos Mykonos", "MYKONOS, GREECE"); the eyebrow `<p>` renders even when empty.
- `AuthorPage/Components/AuthorDetails.vue` / `AuthorBio.vue`: fixed `w-[1128px]` widths overflow on phones; portrait is a background-image `div` with a no-op `alt`; links nested inside `<button>`; `console.log` debugging.
- `FindAnAdvisorPage/Sections/FindAnAdvisorDetailOpenerBio.vue`: banner widths of 150% / 200% overflow sideways; unscoped CSS leaks `.body-text-3 { font-size: 20px }` and `.banner-bio-pic-container img { width: 100% }` globally.
- `Story/Sections/StoriesStoryInsiderBio.vue`: name is an `<h6>`; the `div.insider-description` rule never matches.
- `AdvicePage/Sections/AdviceListOpener.vue`: title is an `<h2>`, so the /advice page has no h1.
- `AdvicePage/Sections/AdvicesAdviceHeader.vue`: placeholder defaults ("Cruise Tips", "Lorem ipsum…").
