# Migration notes: story and directory grids

This family covers the story card grids (the AnchorsGrid family) and the hotel / cruise-line / ship-profile directory card grids. All paths are relative to `resources/js/components/`; the new components live in `design-system/`. No existing site file has been modified. Story copy uses generic placeholders with no real names or brands.

The scoped styles compile through Tailwind with the repo config, with all tokens resolving.

Tests:

```sh
npm test -- run src/components/__tests__/StoryCardGrid.test.js
npm test -- run src/components/__tests__/DirectoryCardGrid.test.js
```

## StoryCardGrid

### Files

- `design-system/StoryCardGrid.vue`
- `design-system/StoryCardGrid.stories.ts`
- `design-system/__tests__/StoryCardGrid.test.js`

### Replaces

- `HomePage/components/AnchorsGrid/AnchorsGrid.vue`: types b, c, d, f, i and k. Types a, g and j are not included (see Not consolidated).
- `HomePage/components/AnchorsGrid/AnchorsGridShipProfile.vue`: type-c-full.
- `HomePage/components/AnchorsGrid/NewStorisAnchorsGrid.vue`: type-k with linked tags, an in-page ad and server "Show More".
- The 9 type CSS files `AnchorsGridType{A..K}.css` (plus the unused `AnchorsGrid.css` and `AnchorsGridTypeE.css`) collapse into one scoped BEM stylesheet.

### Props / variants

- `items: StoryCardItem[]`, where `StoryCardItem extends FeaturedStory` (from `FeaturedStories.vue`): `title` (HTML), `href`, `image?`, `imageAlt?`, `category?`, `authors?: string[]`, `tags?: { label, href? }[]`.
- `variant: 'square' | 'list'`, default `square`.
- `columns?: 1 | 2 | 3`: desktop column count. `square` takes 2 (default) or 3; `list` takes 1 (default) or 2. Out-of-range values clamp to the nearest supported count.
- `headingLevel: 'h2' | 'h3' | 'h4'`, default `h3`.
- `insertAfter?: number` with an `#insert` slot. The slot renders as a full-width `<li>` after N stories, or after the last story if there are fewer.
- `hasMore`, `loading`, `loadMoreLabel` ('Show More') and `loadingLabel` ('Loading...') add a `CtaButton secondary load-more`. The button emits `loadMore`, is disabled while loading, and never emits while loading.
- `#empty` slot, rendered when `items` is empty.
- **Linking.** Normally the whole card is one `<a>`, as in AnchorsGrid. When any tag has an `href`, the card switches to separate links, as in NewStorisAnchorsGrid, because anchors can't nest. The image link and the title link each point to the story; the image link gets `tabindex=-1` and `aria-hidden`.
- Composes `CloudinaryImage` and `CtaButton`.

### Mapping from the old components

**Type to props.** The old type also decided slicing; slicing now happens in the caller.

| Old type | New props                       | Old slice (now done by the caller)                                                                          |
| -------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| b / i    | `variant="square"` (2 cols)     | `index < 2`                                                                                                 |
| f        | `variant="square"` (2 cols)     | all                                                                                                         |
| k        | `variant="square" :columns="3"` | all; NewStoris also used `slice(0, 6)` with the rest after the ad → use `insertAfter=6` and pass every item |
| c        | `variant="list"`                | `index > 1`                                                                                                 |
| c-full   | `variant="list"`                | all                                                                                                         |
| d        | `variant="list" :columns="2"`   | `index > 0`                                                                                                 |

**AnchorsGrid card fields:**

| Prop                 | Source                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `title`              | `listingTitle \|\| title`                                                                                                      |
| `href`               | `` `/stories/${slug}` ``                                                                                                       |
| `image` / `imageAlt` | `cardImage` / `cardImageAlt`                                                                                                   |
| `category`           | `destination.fields.name`, `theme.fields.name` or `advice.fields.name`, chosen by `type` ('Travel Guide' / 'Theme' / 'Advice') |
| `tags`               | for type 'Tags': `theme.fields.tags.map(label => ({ label }))`                                                                 |
| `authors`            | `[author.fields.name, secondAuthor.fields.name]`                                                                               |

Callers that passed the `no-category` class should leave `category` out.

**NewStorisAnchorsGrid** (array rows):

| Prop       | Source                                                                                              |
| ---------- | --------------------------------------------------------------------------------------------------- |
| `title`    | `card[1]`                                                                                           |
| `href`     | `` `/stories/${card[2]}` ``                                                                         |
| `image`    | `card[3]`                                                                                           |
| `imageAlt` | `getImageAlt(card[4], card[3])`                                                                     |
| `tags`     | ``card[6].map(t => ({ label: t.fields.name, href: `/new-stories?travelTypes=${t.fields.slug}` }))`` |
| `authors`  | `[card[7]?.fields?.name, card[8]?.fields?.name]`                                                    |

Also pass `headingLevel="h2"`. The parent keeps the axios offset fetch and passes `hasMore` / `loading`. `InPageAd` goes in `#insert`.

**AnchorsGridShipProfile:** `title` ← ship `fields.name`, `href` ← `` `/ship/${slug}` ``, `image` ← `fields.cardImage`, `category` ← `'Ship profile'` (CSS uppercases it), `authors` ← `[content.name]`.

### Differences from the current site

- **Square, 2 columns (b / f / i):** shared values kept, drift dropped.
  - Title is `text-body-3` with `scr-768:text-display-5`, `leading-none`. Type-b used a non-token `2.5rem`.
  - Image margin is `sp-ml`, then `sp-xl` at ≥1024px (b / i). Type-f used `sp-l`.
  - The desktop row gap is `sp-3xl`. Type-f added `mb-sp-3xl` to the first two cards only, which gave a 128px gap after row 1 (on mobile too) and 32px after later rows.
- **List variant:**
  - The `c` top padding (`pt-sp-l` / `pt-sp-xl`) is section spacing and is dropped. The caller should add it.
  - Type-d's "no rule on the 3rd item at desktop" assumed exactly 4 items. It is now `:nth-child(odd):nth-last-child(2)`, so the last row has no rule whatever the count.
  - Title line-height below 1024px: type-c used `1.8rem`. It is now `leading-[1.2]` (the same at 24px, and it scales at 32px). At 1024px and up it is `leading-normal`.
  - `shrink-0` is added to the thumbnail.
- **Byline.** Sources capitalised the whole line and used a `normal-case` span for "and B". It now renders as plain "By A and B" (or "A, B and C"), the same formatting as `FeaturedStories`. NewStoris linked the author name to the story itself, which looks like a bug, so it is now plain text.
- **Tag separator.** NewStoris used ". " and AnchorsGrid used " • ". It is now " • ".
- **Mobile margin.** AnchorsGrid's ≤480px `.mtop { margin-top: 10px }` is dropped. The body's flex gap already spaces the rows.
- **Images.** `quality="auto:best"` everywhere, with these widths and sizes:
  - square, 2 columns: width 900, sizes `(min-width:1024px) 800px, 100vw`
  - square, 3 columns: width 900, sizes `(min-width:1024px) 700px, 92vw` (from AnchorsGrid type-k). NewStoris used a flat `700px`.
  - list: width 450, sizes `280px`
  - AnchorsGridShipProfile used a raw `<img>` and now gets `CloudinaryImage`.
- **Markup.** Cards are now `ul > li`. The heading keeps the `cta-text` class so the global h2 hover underline in `_elements.css` still applies.

### Caveats

- The `#insert` slot is meant for the `square` variant. In `list` with 2 columns, an insert row would throw off the last-row rule.
- Callers that forced `[&_h3]:!text-heading-3`, such as the CruiseLineShipProfiles c-full list, can keep that class override from outside, since it uses a descendant selector with `!important`.

## DirectoryCard and DirectoryCardGrid

### Files

- `design-system/DirectoryCard.vue`
- `design-system/DirectoryCard.stories.ts`
- `design-system/DirectoryCardGrid.vue`
- `design-system/DirectoryCardGrid.stories.ts`
- `design-system/__tests__/DirectoryCardGrid.test.js` (covers both)

### Replaces

- `CruiseLineDirectory/components/CruiseLineDirectoryAnchorGrid.vue` and its `CruiseLineDirectoryAnchorsGrid.css`
- `HotelDirectory/components/HotelDirecotryAnchorGrid.vue` and its `HotelDirectoryAnchorsGrid.css`
- `ShipProfileDirectory/components/ShipProfileDirectoryAnchorGrid.vue` and its `ShipProfileDirectoryAnchorsGrid.css`

### Props / variants

`DirectoryCard` takes a `DirectoryCardItem` plus two extras:

- `title` (HTML), `href`, `image?`, `imageAlt?`
- `eyebrow?`: HTML caption above the title.
- `rating?`: hotel stars; 0 hides them.
- `location?`: caption under the title.
- `details?: { label, value }[]`. Values render as HTML. Empty, null or blank values are dropped together with their divider.
- Extras: `headingLevel: 'h2' | 'h3'` (default `h2`) and `imageSizes` (override).

`DirectoryCardGrid`:

- `items: DirectoryCardItem[]`: the full result set.
- `initialCount` (6) and `increment` (6): client-side paging.
- `loadMoreLabel`, default 'Show More'.
- `headingLevel`.
- Emits `showMore(visibleCount)`.
- Paging resets to the first page when `items` or `initialCount` changes (search or filters).
- `#empty` slot.

There is one card with no variants; the three directories differ only in which optional fields they fill.

Composes `CloudinaryImage`, `CtaButton` and `Common/Sections/Filters/Components/StarsRating.vue` (the 12px stars the hotel grid used; DS `StarRating` is a larger, animated hero version).

### Mapping from the old components

**Cruise line** (`componentData['cruise-lines']` rows):

| Prop                         | Source                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `title`                      | `card[1] \|\| card[2]`                                                         |
| `href`                       | `` `/cruise-line/${card[2]}` ``                                                |
| `image`                      | `card[3]`                                                                      |
| `imageAlt`                   | `getImageAlt(card[8], card[3])`                                                |
| `details`                    | Fleet `card[4]`, Newest Ship `card[6]?.fields.name ?? card[5]`, Type `card[7]` |
| `initialCount` / `increment` | `DIRECTORY_CONFIG.cruiseLines`                                                 |

**Hotel** (`componentData.hotels`):

| Prop       | Source                                                                                 |
| ---------- | -------------------------------------------------------------------------------------- |
| `title`    | `card[1] \|\| card[2]`                                                                 |
| `href`     | `` `/hotel/${card[2]}` ``                                                              |
| `image`    | `card[3]`                                                                              |
| `imageAlt` | `getImageAlt(card[11], card[3])`                                                       |
| `rating`   | `parseFloat(card[7] \|\| 0)`                                                           |
| `location` | `card[5].fields.name - card[4].fields.name` (with the same fallbacks)                  |
| `details`  | Airport `` `${card[8]} miles` ``, Rooms `card[9]`, Style `card[6]`, Setting `card[10]` |

**Ship** (`componentData.shipProfile`):

| Prop       | Source                                                                |
| ---------- | --------------------------------------------------------------------- |
| `title`    | `card[1]`                                                             |
| `href`     | `` `/ship/${card[2]}` ``                                              |
| `eyebrow`  | `card[3]?.fields.name`                                                |
| `image`    | `card[4]`                                                             |
| `imageAlt` | `getImageAlt(card[9], card[4])`                                       |
| `details`  | Launched `card[6]`, Guests `card[5]`, Type `card[8]`, Style `card[7]` |

The ship source gates Guests on `card[4]` (the image). That is a typo; the mapping should use `card[5]`.

Section chrome stays with the caller: the `GridSection` wrapper (`range-recommends-wrapper`, `mb-6` / `scr-1024:mb-16`, white `max-w-1440` inner) and its `TitleWithCTA`.

### Differences from the current site

The three CSS files had drifted apart; they are normalised as follows.

- **Image.** `aspect-[664/402.42]` at every breakpoint with a `bg-neutral-400` placeholder, from Hotel. Ship only had the ratio at ≥1024px, and Cruise had no placeholder.
- **Facts row alignment.** Hotel used a fixed `h-[242px]` details block with `justify-between` to line up facts rows. Cards are now flex columns stretched to the row height, with the details block growing, so facts rows line up without a fixed height. The gap is `sp-ml`, then `sp-xl` at ≥768px (from Cruise); Ship used `sp-xl` throughout.
- **Title.** Now `text-heading-3` (24px) below 1024px and `text-heading-2` (32px) from 1024px, primary font, `leading-normal`. Before: Cruise went 18px → 32px; Ship was 24px at ≤640px, 18px from 641 to 1023px, then 32px; Hotel was 32px everywhere with `leading-[1.4]`.
- **Fact value.** `text-base`, then `scr-768:text-heading-4` (16 → 18px, from Cruise). Hotel and Ship forced 18px with `!important`. The smaller mobile size fits four facts at 320px.
- **Fact spacing.** Label-to-value gap is `sp-l` (Hotel and Ship; Cruise used 16px). Gap between facts is `sp-sm` (12px), then `sp-l` at ≥1024px; before, Ship used 0.7rem, Hotel `gap-2` and Cruise `gap-4`.
- Cruise's ≤640px "facts row full width with space-between" is not adopted.
- **Dividers.** The source put `<div class="w-px bg-gray-300">` between items and used `i < fields.length - 1`, which left a trailing divider when the last field was empty. Now each fact after the first gets `border-l border-gray-300` and padding: the same look, and valid inside a `<dl>`.
- **Markup.** The source used `dt` / `dd` without a `dl`. Facts are now a real `<dl>` with grouping `<div>`s.
- The "Show More" condition is unchanged (`items.length > visible`).

### Caveats

- The Common `StarsRating` logs a Vue warning: `:key="half"` refers to an undefined variable. This bug is in the existing component, which is unchanged.
- The search, debounce and remount logic in `HotelDirectoryListGrid.vue` stays in the page. The grid only resets its paging when it receives new `items`.

## Not consolidated

- **AnchorsGrid types a / g / j** (`AnchorsGrid.vue`, e.g. used by `StoryCategory/sections/StoryCategoryGridSection.vue`): already covered by `FeaturedStories`, which has the same card (140px thumbnail on mobile, 540px-tall column on desktop, category, "By A and B") and the same image sizes. Use it with `title` left empty for a bare grid. Gaps to know about (fixing them means changing `FeaturedStories`):
  - `FeaturedStories` renders titles as text, not HTML.
  - It lays out with `auto-fit` grid columns, not 25% flex-basis.
  - It still renders an empty `<header>`.
- **`HomePage/components/AnchorMosaic/AnchorMosaic.vue`:** part of the homepage hero, so out of scope. It shares a grid cell with HeroSection, is tied to `RangeHeaderLogoStore` `restingTop`, composes ArticleAnchor and is fixed at four items.
- **`*GridSection.vue` wrappers:** thin section shells (wrapper padding plus a `TitleWithCTA` heading plus a grid). They don't need their own DS component; each becomes that shell around a DS grid:
  - `CruiseLineDirectory/sections/CruiseLineDirectoryGridSection.vue`, `HotelDirectory/sections/HotelDirectoryGridSection.vue` and `ShipProfileDirectory/sections/ShipProfileDirectoryGridSection.vue` → `DirectoryCardGrid`.
  - `StoryCategory/sections/StoryCategoryGridSection.vue` (type-g) → `FeaturedStories`.
  - `NewStoryCategory/sections/StoryCategoryGridSection.vue` (type-k) → `StoryCardGrid`.
  - Dead imports to drop when migrating: `HotelDirecotryAnchorGrid` in the cruise section and `StoryCategoryData` in both story sections.
- **Already on `ImageCardGrid`:**
  - `TravelGuides/sections/DestinationsGridSection.vue`
  - `TravelGuides/sections/TravelGuidesListGrid.vue` (plus SearchBar and an inline "No results")
  - `StoryCategory/sections/StoryCategoryListGrid.vue`
  - `Magazines/sections/MagazinesListGridSection.vue`
  - `Magazines/sections/MagazinesListGrid.vue`, a one-line wrapper around MagazinesListGridSection.
- **`Magazines/components/MagazinesGrid/MagazinesGrid.vue`** (and its only user, `Magazines/sections/MagazinesGridSection.vue`): one-off. It is a 2:3 poster cover (`object-contain`) with the title _below_ the image, so `ImageCard`'s overlay title doesn't fit. It could become an `ImageCard` `poster` variant later. Its `.gradient` CSS is dead.
- **`*ListGrid.vue` page shells:** `CruiseLineDirectory/sections/CruiseLineDirectoryListGrid.vue`, `HotelDirectory/sections/HotelDirectoryListGrid.vue`, `ShipProfileDirectory/sections/ShipProfileDirectoryListGrid.vue`, `NewStoryCategory/sections/NewStoryCategoryListGrid.vue`, `NewStoryCategory/sections/StoryCategoryListGrid.vue`, `NewStoryCategory/NewStoryCategoryListGrid.vue`.
  - Each combines the listing hero (Breadcrumbs plus `TitleH1WithCTA`, out of scope), filters (`DirectoryFilters` or `SearchBar`), a grid (now `DirectoryCardGrid`, `StoryCardGrid` or `FeaturedStories`), and sometimes an ad.
  - What's left is page layout and breadcrumb spacing. The breadcrumb wrapper height (2/4/8rem) and margin (2/4rem) drift between copies.
  - Not worth a component of its own.
  - `NewStoryCategory/sections/StoryCategoryListGrid.vue` renders static `StoryCategoryData` test data (dev-only via `NewStoryCategoryDevOnly`).
- **Empty state:** `SearchEmptyState` is not on dev yet (RAN-759). Both grids offer an `#empty` slot instead.

## Site bugs found

- `ShipProfileDirectory/components/ShipProfileDirectoryAnchorGrid.vue`: gates the Guests fact on `card[4]` (the image) instead of `card[5]`.
- Directory grids: `i < fields.length - 1` leaves a trailing divider when the last field is empty; `dt` / `dd` used without a `dl`.
- `HomePage/components/AnchorsGrid/NewStorisAnchorsGrid.vue`: links the author name to the story itself.
- `HomePage/components/AnchorsGrid/AnchorsGrid.vue` type-f: `mb-sp-3xl` on the first two cards only gives a 128px gap after row 1 (also on mobile) and 32px after later rows.
- `Common/Sections/Filters/Components/StarsRating.vue`: `:key="half"` refers to an undefined variable (Vue warning).
