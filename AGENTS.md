# AGENTS.md

Rules for AI agents (and people) adding to or changing the Range design system. Read this before writing a component. The full record is in [`docs/design-system.md`](docs/design-system.md); per-family details are in [`docs/migration-notes`](docs/migration-notes).

## Commands

```bash
npm run storybook          # port 6006
npm run test:run           # all unit tests, once
npm test -- run src/components/__tests__/IconCircleButton.test.js   # one file
npm run visual             # screenshot tests (Storybook must be running)
npm run visual:update      # re-record screenshots after an intended change
```

Run tests through `npm test` / `npm run test:run`: they pass `--dom`. A bare `npx vitest` has no DOM.

## Before you add a component

1. **Look for one that exists.** Check the Component index page in Storybook and [`docs/design-system.md`](docs/design-system.md). Extending a component with a variant beats adding a near-copy. Near-copies are the problem this library was built to remove.
2. **Match Figma.** Spacing, type and colour come from the Range Figma library. If a design asks for a value that isn't a token, stop and flag it. Don't invent a value.

## How components are built

- **Plain props.** Never take a CMS payload (`data`, `content`). Mapping CMS data to props belongs to the host app.
- **A `variant` string union**, not piles of booleans. Use slots where the content genuinely varies.
- **Tokens only.** Use the utilities from [`src/css/tokens.css`](src/css/tokens.css): `p-sp-ml`, `gap-sp-l`, `type-heading-2`, `scr-1024:`, `text-primary`. No raw Tailwind numbers, hex values or pixel sizes in components. A `<style>` block reaches the utilities with `@reference "@css/design-system.css";` and `@apply`.
- **Self-contained.** A component must not depend on a host's global CSS, on a CDN or on the CMS. Images go through `BaseImage` and the host's loader (`src/components/image.ts`).
- **Mobile first.** The site switches from Figma's Mobile (393) to Desktop (1440) frame at `scr-1024`.

## Accessibility (not optional)

- Use semantic elements first: `<button>` for actions, `<a href>` for navigation, `<nav>`, `<ol>`, `<figure>`, `<blockquote>`. Add ARIA only where HTML can't express it.
- Every interactive element has an accessible name. Icon-only controls take a required `label` prop.
- Decorative images and icons get `aria-hidden="true"` (and an empty `alt` for images). Meaningful ones get real alternative text.
- No invalid nesting: no `<a>` inside `<button>`, no rich text `<p>` inside a `<p>` (use a `div` wrapper).
- Form fields: a visible label (or, at least, an accessible name), errors announced with `role="alert"` and linked with `aria-invalid` and `aria-describedby`.
- Don't remove or override the shared focus ring in [`src/css/design-system-base.css`](src/css/design-system-base.css).
- Links that open a new tab say so to screen readers (`NewTabIndicator`, or the `newTab` prop where it exists).
- Respect `prefers-reduced-motion`. Sliders start paused for those users.
- Check the story in Storybook's Accessibility panel. A component ships with zero axe violations.

## Every component ships with

1. The component in `src/components/`.
2. A story, `<Name>.stories.ts`, titled `<Category>/<Name>` with a category from `options.storySort` in [`.storybook/preview.ts`](.storybook/preview.ts) (`Features/<Area>/<Name>` for area-specific ones). `catalogue.test.ts` fails on anything else.
3. A test in `src/components/__tests__/`: variants, props, emitted events, and the accessibility contract (names, roles, ARIA wiring).
4. Updated screenshots (`npm run visual:update`) if the change is visible, and a note in `docs/design-system.md` for anything another person needs to know.

## Tokens

- Add or change a value in `tokens.css` only, and keep Figma's name.
- Then update [`src/components/foundations/tokens.ts`](src/components/foundations/tokens.ts) so the Foundations pages list it. `tokens.test.ts` fails until you do.
- Mark values that aren't in Figma with a "not in Figma" comment, so they are either added to Figma or retired.

## Done means

- `npm run test:run` passes.
- `npm run build-storybook` succeeds.
- The story has no axe violations.
- Screenshots show only the change you intended.
