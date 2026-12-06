import { addons } from 'storybook/manager-api'

import { rangeTheme, SIDEBAR, sidebarPalette } from './theme'

addons.setConfig({
  theme: rangeTheme,
  // Category names show as headings, so the catalogue reads as a map.
  sidebar: { showRoots: true },
})

/*
 * Sidebar styling the theme has no setting for. Storybook's theme gives the
 * sidebar and the rest of its UI one text colour, so a dark sidebar beside a
 * white page is done here, scoped to the sidebar.
 */
const { charcoal, cream, muted } = sidebarPalette
const primary = '#020617' // --color-primary
const side = '#storybook-sidebar-region'

let css = `
  /* Category headings (Getting Started, Action…) in the regular weight. */
  ${side} .sidebar-subheading,
  ${side} .sidebar-subheading button {
    font-weight: 400;
  }

  /* The selected story keeps its Primary bar but not Storybook's bold: Gibson
     at 700 is hard to read at sidebar size. */
  ${side} .sidebar-item[data-selected='true'],
  ${side} .sidebar-item[data-selected='true'] a,
  ${side} .sidebar-item[data-selected='true'] button {
    font-weight: 400;
  }

  /* Hover: a faint Primary tint instead of Storybook's light blue row and
     bright blue "…" (context menu) button. */
  ${side} .sidebar-item:not([data-selected='true']):hover {
    background: rgb(2 6 23 / 0.06);
  }
  /* Storybook also draws a pale blue box-shadow round it (a fade over the
     label); the plain tint is enough. */
  ${side} button[aria-label='Open context menu'],
  ${side} button[aria-label='Open context menu']:hover {
    box-shadow: none;
  }
  ${side} button[aria-label='Open context menu'] {
    background: transparent;
    color: ${primary};
  }
  ${side} button[aria-label='Open context menu']:hover,
  ${side} button[aria-label='Open context menu']:focus-visible,
  ${side} button[aria-label='Open context menu'][aria-expanded='true'] {
    background: rgb(2 6 23 / 0.1);
    color: ${primary};
  }
  ${side} .sidebar-item[data-selected='true'] button[aria-label='Open context menu'],
  ${side} .sidebar-item[data-selected='true'] button[aria-label='Open context menu']:hover {
    background: rgb(255 255 255 / 0.15);
    color: #ffffff;
  }
`

if (SIDEBAR === 'dark') {
  css += `
  ${side} {
    background: ${charcoal};
    color: ${cream};
    scrollbar-color: rgb(255 255 255 / 0.25) ${charcoal};
  }
  ${side} .sidebar-subheading,
  ${side} .sidebar-subheading button {
    color: ${muted};
  }
  ${side} .sidebar-item,
  ${side} .sidebar-item a,
  ${side} .sidebar-item button {
    color: ${cream};
  }
  ${side} .sidebar-item:hover,
  ${side} .sidebar-item:focus-within {
    background: rgb(255 255 255 / 0.08);
  }
  /* Component and folder icons are drawn in the dark text colour; the
     document and story icons keep Storybook's own colours. */
  ${side} .sidebar-item svg[type='component'],
  ${side} .sidebar-item svg[type='group'],
  ${side} .sidebar-item svg:not([type]) {
    color: ${muted};
  }
  /* The page you are on: cream, with charcoal text and icon. */
  ${side} .sidebar-item[data-selected='true'],
  ${side} .sidebar-item[data-selected='true']:hover {
    background: ${cream};
  }
  ${side} .sidebar-item[data-selected='true'],
  ${side} .sidebar-item[data-selected='true'] a,
  ${side} .sidebar-item[data-selected='true'] svg {
    color: ${charcoal};
  }
  /* Search field and the header's buttons. */
  ${side} .search-field {
    border-color: rgb(255 255 255 / 0.3);
    background: transparent;
  }
  ${side} .search-field:focus-within {
    border-color: ${cream};
  }
  ${side} .search-field input {
    background: transparent;
    color: ${cream};
  }
  ${side} .search-field input::placeholder {
    color: ${muted};
    opacity: 1;
  }
  ${side} .search-field,
  ${side} .search-field svg,
  ${side} .search-field code,
  ${side} .sidebar-header button,
  ${side} .search-field button {
    color: ${muted};
  }
  ${side} .sidebar-header button:hover,
  ${side} .search-field button:hover {
    background: rgb(255 255 255 / 0.08);
    color: ${cream};
  }
  ${side} :focus-visible {
    outline-color: ${cream};
  }
`
}

/*
 * Storybook sets its buttons, tabs and toolbar labels (Run tests, Controls,
 * Share, the zoom level) in bold. Gibson at 700 is heavy at that size, so
 * they take the regular weight; the story tree keeps its own weight.
 */
const tree =
  ':not(.sidebar-item, .sidebar-item *, .sidebar-subheading, .sidebar-subheading *)'
css += `
  :is(button, button *, a, strong, b, [role='tab'], [role='tab'] *)${tree} {
    font-weight: 400;
  }
`

const style = document.createElement('style')
style.dataset.range = 'sidebar'
style.textContent = css
document.head.appendChild(style)
