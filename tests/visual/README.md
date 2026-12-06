# Visual tests

Screenshot tests that run on your machine. Record what the site and the design-system components look like before a change, make the change, then compare. Every difference shows up in a report, side by side, with the changed pixels highlighted.

Nothing here runs in the deploy pipeline yet. The screenshots stay on your machine (`__screenshots__/` is ignored by git), because they depend on the machine's fonts and on the current Contentful content.

## What it covers

| Suite | What | Widths |
|---|---|---|
| `components-desktop`, `components-mobile` | Every story in Storybook: the design system and the **Foundations** pages, about 280 stories | desktop 1440, mobile 393 |
| `pages` | 26 pages, one of each kind (home, story, travel guide, offer, advisor, directories, awards, static pages…); see `pages.spec.ts` | desktop 1440, tablet 768, mobile 393, in one test per page |

The component suites run in parallel and take about 2 minutes. The page suite loads one page at a time and takes about 9 minutes: `php artisan serve` answers one request at a time, and when pages load in parallel the site's CSS files arrive in a different order, which on some pages changes the padding (several copies of `SectionsStructure.css` define the same class differently; the `Section` component will remove that).

### Kept stable on purpose

- **Sliders** start paused (the tests ask for reduced motion), so each shows its first slide.
- **Randomness in the browser** (the offers list shuffles its cards) is seeded, so it's the same on every run.
- **Scrollbars** are hidden from the first paint, so they never take width from the page.
- **Masked** (a solid box) because they change on every request: the Advisor Match slider (random advisors), embedded videos, HubSpot forms.
- **Left out** of the screenshot because the server returns them in a different order each time: the advisors list, and the cards and offers on the cruise line, ship and hotel directories. The cards are covered by the component suites.
- Laravel Debugbar is hidden.

## Before you start

Run the servers the tests screenshot:

- `npm run storybook` (port 6006) for the components
- the site on port 8001 and `npm run dev` (Vite) for the pages

## Workflow

```bash
# 1. Before changing anything: record the "before" screenshots.
npm run visual:update

# 2. Make the change.

# 3. Compare. Fails on any difference larger than anti-aliasing noise.
npm run visual

# 4. See what changed: before, after and a diff for each failure.
npm run visual:report

# 5. If the differences are the ones you meant, record them as the new "before".
npm run visual:update
```

Run part of it with Playwright's own options after `--`:

```bash
npm run visual -- --project=components-desktop   # one component suite
npm run visual -- --project=pages -g "Story"     # pages whose name matches
npm run visual:update -- -g "Image Card"         # re-record a few
```

## Notes

- Page content comes from Contentful (the environment in your `.env`), so record and compare close together: an editor's change in between shows up as a difference.
- New stories and pages have no "before" screenshot yet. Their first `npm run visual` fails with "missing snapshot" and writes one; the run after that compares.
- Allowed difference: 0.1% of the pixels, enough for anti-aliasing and no more.
