# Range Design System

The component library behind [rangetravel.com](https://rangetravel.com), the editorial travel site of Range by Ensemble: 104 Vue 3 components, one token file taken from the Figma library, and a documented Storybook.

I designed and built this system while leading the front end at Ensemble Travel Group. It replaced a site where every section carried its own copy of its markup and styles. This repository is the library on its own, extracted from the site's codebase and published with Ensemble's permission.

Omar Almasry · [omaralmasry.com](https://omaralmasry.com)

## What changed on the site

The refactor consolidated hundreds of near-identical components into one prop-driven library. Measured against the site's `dev` branch, from the two production builds:

|                                                      | Before    | After     | Change |
| ---------------------------------------------------- | --------- | --------- | ------ |
| Components outside the design system                 | 324       | 49        | −85%   |
| Total CSS shipped                                    | 623 KB    | 249 KB    | −60%   |
| CSS files                                            | 165       | 28        | −83%   |
| JavaScript per page (compressed, average of 10 page types) | 208 KB | 135 KB | −35%   |
| Main script run before a page is interactive         | 409 KB    | 223 KB    | −45%   |
| Lines of component code                              | 45,825    | 27,486    | −40%   |

About 58,000 lines of unused code were removed. Each removal was checked against the CMS, read-only, in staging and production, so no published page lost a component.

Page-weight figures are computed from the builds, not timed in a browser.

## What's in the library

- **One token file.** [`src/css/tokens.css`](src/css/tokens.css) holds every brand value: colours, type styles, spacing, layout, radii, shadow and motion. Names follow Figma (Figma "Spacing/ml" is `sp-ml`; "Heading 2" is `type-heading-2`), so a value in a design maps to one class. Values the Figma file doesn't define are marked "not in Figma".
- **Components with variants, not copies.** Each family of near-duplicates became one component with a `variant` union and slots where content genuinely varies. Where copies had drifted apart by accident, the most correct one won, and every visible difference is written down in [`docs/migration-notes`](docs/migration-notes).
- **Documentation that can't drift.** The Foundations pages in Storybook read the token file directly, and a test fails if a token is added, renamed or removed without the docs following. Another test enforces the Storybook catalogue (every title sits in a known category and ends in its component's name). The component index is generated from the files.
- **A safety net.** 461 unit tests across 79 files (Vitest), plus Playwright screenshot tests for every story at desktop and mobile widths.
- **Accessibility built into the components.** Every icon button and logo has an accessible name. Form fields wire errors through `aria-invalid`, `aria-describedby` and `role="alert"`. Breadcrumbs are a labelled `<nav>` with `aria-current`. Invalid nesting from the old markup (links inside buttons, paragraphs inside paragraphs) is gone, and one shared focus ring stays visible on every surface. Storybook runs axe on every story through the a11y addon.
- **Standalone by design.** Components don't depend on a host's global CSS, a CDN or the CMS. Images go through a loader the host provides, and the stories ship with their own photographs.

## Getting started

Requires Node 20 or later.

```bash
npm install
npm run storybook      # http://localhost:6006
npm test               # Vitest, watch mode
npm run test:run       # Vitest, once
npm run build-storybook
```

Screenshot tests (with Storybook running on port 6006):

```bash
npm run visual:update  # record the "before" screenshots
npm run visual         # compare after a change
```

Screenshots stay on your machine, because they depend on its fonts.

## Layout

```
src/
  components/          the library: components, stories, tests
    foundations/       Storybook's Getting Started and Foundations pages
    stories/           sample photographs and data for the stories
  css/                 tokens.css, the library stylesheet, base rules
  internal/            helpers the components use (icons, composables, stores)
.storybook/            Storybook config and the Range theme
docs/                  design system record, token table, migration notes
tests/visual/          Playwright screenshot tests
```

## Working with AI agents

The repository includes [`AGENTS.md`](AGENTS.md), the rules agents follow when they add or change components here, so new work stays on the system instead of drifting from it.

## Notice

The code is shared as a portfolio piece, with permission from Ensemble Travel Group. The Range and Ensemble names, logos, typefaces and photography belong to their owners and are not licensed for reuse. The brand fonts load from Range's Adobe Fonts kit, which only serves Range's domains, so elsewhere the stories fall back to sans-serif.
