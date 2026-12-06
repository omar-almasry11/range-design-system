# Design tokens

The brand values live in [`src/css/tokens.css`](../../src/css/tokens.css), taken from the original Range Travel website design in Figma, whose variables come from the **Range Design System** library. Names follow Figma, so a value in a design maps straight to a class. Storybook draws all of them under **Foundations** (Colors, Typography, Spacing & layout, Radius & shadow, Logos), reading each value from the token file; compare those pages with Figma when something looks off. **Getting Started › How tokens work** explains how to use them in code.

Figma has two modes: Mobile (393 wide) and Desktop (1440). Type sizes are fluid between them; page layout switches from the mobile to the desktop values at 1024px (`scr-1024`).

## Type styles

One utility per Figma text style. Each sets the font, weight, size, line height and letter spacing. Choose the style the design uses, whatever the HTML tag: an `h2` can be `type-heading-1`.

Sizes are fluid (`clamp()`): each grows in a straight line from its Figma mobile size on a 393px screen to its desktop size at 1440px, and holds outside that range. The middle term mixes `rem` and `vw`, so browser zoom and the reader's font-size setting still scale the text, and no style grows to more than 2.5× its mobile size, so text can be zoomed to 200% (WCAG 1.4.4). The sizes are also available as variables, `--type-heading-1` and so on.

Letter spacing is in `em` (Figma's 18% is `0.18em`), so it stays in proportion as the size changes.

| Utility | Figma style | Font | Mobile → desktop (px) | Line height | Letter spacing |
|---|---|---|---|---|---|
| `type-display-1` | Display 1 | Fields Light | 72* → 140 | 1 | 0 |
| `type-display-2` | Display 2 | Fields Light | 72 → 96 | 1 | 0 |
| `type-display-3` | Display 3 | Fields Light | 64 → 72 | 1 | 0 |
| `type-display-4` | Display 4 | Fields Light | 48 → 64 | 1 | 0 |
| `type-heading-1` | Heading 1 | Fields Regular | 32 → 48 | 1 | 0 |
| `type-heading-2` | Heading 2 | Fields Regular | 24 → 32 | 1 | 0 |
| `type-heading-3` | Heading 3 | Fields Regular | 18 → 24 | 1 | 0 |
| `type-heading-4` | Heading 4 | Fields Regular | 16 → 18 | 1 | 0 |
| `type-subtitle-1` | Subtitle 1 | Gibson Book | 48 → 72 | 1 | 0.5% |
| `type-subtitle-2` | Subtitle 2 | Gibson Book | 32 → 48 | 1 | 0.5% |
| `type-subtitle-3` | Subtitle 3 | Gibson Book | 18 | 1.4 | 0.5% |
| `type-subtitle-4` | Subtitle 4 | Gibson Book | 14 | 1.4 | 0.5% |
| `type-body-1` | Body 1 | Gibson Book | 32 → 52 | 1.2 | 0 |
| `type-body-2` | Body 2 | Gibson Book | 24 → 32 | 1.4 | 0 |
| `type-body-3` | Body 3 | Gibson Book | 16 → 24 | 1.4 | 0 |
| `type-caption-1` | Caption 1 | Gibson Regular | 12 | 1 | 18% |
| `type-caption-2` | Caption 2 | Gibson Regular | 16 | 1 | 18% |
| `type-caption-3` | Caption 3 | Gibson Regular | 16 → 20 | 1 | 28% |
| `type-button` | Button Text | Gibson Regular | 16 | 1 | 0.5% |

\* Figma has no mobile size for Display 1; it starts at Display 2's.

Captions don't force uppercase. Add `uppercase` where the design has it (eyebrows), and leave it off for bylines.

The older `heading-text-*`, `subtitle-text-*`, `body-text-*`, `caption-text-*` and `display-text-*` classes in `_text.css` still work but don't match Figma on mobile. Components move to `type-*` as they are refactored, and the old classes are removed at the end.

## Colours

| Class suffix | Figma | Value |
|---|---|---|
| `primary` | Colours/Primary | `#020617` |
| `accent` | Colours/Accent | `#f9f5ef` |
| `neutral-100` … `neutral-600` | Colours/Neutral 100 … 600 | `#f7f7f7`, `#eeeeee`, `#e0e0e0`, `#cbcbcb`, `#b5b9be`, `#4f4f4f` |
| `success`, `warning`, `error` | Not in the Figma frames | `#15b097`, `#eda145`, `#c03744` (the site's values) |

`neutral-300` was `#eeeeee` (a copy of `neutral-200`) until December 2026; it is now Figma's `#e0e0e0`.

## Spacing

Figma Spacing/* as `sp-*`, used with any spacing utility (`p-sp-m`, `gap-sp-l`, `mt-sp-2xl`).

| `sp-2xs` | `sp-xs` | `sp-s` | `sp-sm` | `sp-m` | `sp-ml` | `sp-l` | `sp-xl` | `sp-2xl` | `sp-3xl` | `sp-4xl` | `sp-5xl` |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 4 | 6 | 8 | 12 | 16 | 24 | 32 | 48 | 64 | 96 | 120 | 160 |

## Page layout

Measured in the Figma page frames.

| Token | Use | Mobile | 768–1023 | Desktop (1024+) |
|---|---|---|---|---|
| `gutter` | Page side padding: `px-gutter` | 16 | 24* | 40 |
| `section` | Space between sections: `pb-section`, `py-section` | 64 | 64 | 160 |
| `section-header` | Heading to content: `gap-section-header` | 32 | 32 | 64 |

\* Figma has no tablet frames; 24 is an in-between value.

`page-container` is the usual wrapper: full width, the page gutter, and content capped at 1360px (`max-w-content`) and centred. Other widths: `max-w-inset` (1128, for CTA, newsletter and contact blocks) and `max-w-article` (664, the story text column).

## Radius and shadow

`rounded-brd-*`. The `brd-` prefix keeps them apart from Tailwind's own `rounded-sm`, `rounded-md` and the rest.

| `brd-xs` | `brd-s`* | `brd-sm` | `brd-m` | `brd-ml`* | `brd-lg` | `brd-xl`* | `brd-round` |
|---|---|---|---|---|---|---|---|
| 4 | 8 | 12 | 20 | 32 | 48 | 72 | 999 |

\* In the Figma library but not used in the frames read; the site's values are kept. `brd-xxs` (4) remains for existing code.

`shadow-card`: Figma "Drop Shadow", `0 4px 10px` at 25% `#9e9e9e`.

## Motion

Site values (Figma defines none): the durations and curves the components already shared.
`duration-fast` 150ms · `duration-base` 200ms · `duration-moderate` 300ms · `duration-slow` 500ms;
`ease-standard` `cubic-bezier(0.4, 0, 0.2, 1)` (the default of every `transition-*` utility) and
`ease-expressive` `cubic-bezier(0.22, 1, 0.36, 1)`. Storybook: **Foundations › Motion**. Timings
still off the scale are listed in [refactor-issues.md](refactor-issues.md) (S43).

## Open questions for design

- The mobile size of Display 1.
- The values of Radius xxs, s, ml and xl, and whether the status colours (success, warning, error) are in the library.
- The tablet gutter (768–1023px).
