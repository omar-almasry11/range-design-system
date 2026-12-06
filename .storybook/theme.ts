import { create } from 'storybook/theming/create'

/*
 * The Storybook chrome (sidebar, toolbar, docs pages) in the Range brand.
 *
 * Storybook's own UI is a separate document from the stories, so it cannot
 * read the CSS variables in src/css/tokens.css. Each value below is a
 * copy of one token, named beside it. This file styles the documentation
 * only; it is never a source for a component, and a change to a colour in
 * tokens.css is repeated here by hand.
 */
const palette = {
  primary: '#020617', // --color-primary
  accent: '#f9f5ef', // --color-accent
  neutral100: '#f7f7f7', // --color-neutral-100
  neutral300: '#e0e0e0', // --color-neutral-300
  neutral400: '#cbcbcb', // --color-neutral-400
  neutral600: '#4f4f4f', // --color-neutral-600
  white: '#ffffff',
}

/**
 * The sidebar's look: 'dark' is a charcoal sidebar (#231f20) beside the white
 * page, 'light' the Accent cream. A trial: change this one word to compare.
 * The colours are applied in manager.ts.
 */
export const SIDEBAR: 'dark' | 'light' = 'light'

export const sidebarPalette = {
  charcoal: '#231f20', // the dark sidebar; not a token in tokens.css
  cream: palette.accent,
  muted: '#b5b9be', // --color-neutral-500
}

export const rangeTheme = create({
  base: 'light',

  brandTitle: 'Range design system',
  brandUrl: './',
  brandImage:
    SIDEBAR === 'dark'
      ? './storybook-assets/range-logo-white.svg'
      : './storybook-assets/range-logo.svg',
  brandTarget: '_self',

  // Range has one brand colour: selected items, active tabs and links are
  // Primary, on the Accent cream.
  colorPrimary: palette.primary,
  colorSecondary: palette.primary,

  appBg: palette.accent,
  appContentBg: palette.white,
  appPreviewBg: palette.white,
  appBorderColor: palette.neutral300,
  appBorderRadius: 12, // --radius-brd-sm

  // Gibson, the site's text face (--font-secondary); loaded in manager-head.html.
  fontBase:
    '"canada-type-gibson", ui-sans-serif, system-ui, -apple-system, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',

  textColor: palette.primary,
  textInverseColor: palette.accent,
  textMutedColor: palette.neutral600,

  barBg: palette.white,
  barTextColor: palette.neutral600,
  barHoverColor: palette.primary,
  barSelectedColor: palette.primary,

  buttonBg: palette.white,
  buttonBorder: palette.neutral400,
  booleanBg: palette.neutral100,
  booleanSelectedBg: palette.white,

  inputBg: palette.white,
  inputBorder: palette.neutral400,
  inputTextColor: palette.primary,
  inputBorderRadius: 8, // --radius-brd-s
})
