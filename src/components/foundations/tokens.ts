/**
 * What the Foundations pages in Storybook show.
 *
 * Values are never copied here: every one is read from the source of
 * src/css/tokens.css, so a page cannot drift from the token file. This
 * file adds what the CSS can't say: what a token is for and the class that
 * applies it. `__tests__/tokens.test.ts` fails when a token is added, renamed
 * or removed in tokens.css without this file keeping up.
 *
 * Class names are written out in full: Tailwind only generates the classes
 * it finds in the source.
 */
import source from '../../css/tokens.css?raw'

export const tokenSource: string = source

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** The first value declared for `--<name>` (the mobile one, where it changes). */
export function tokenValue(name: string): string {
  const match = tokenSource.match(
    new RegExp(`^\\s*--${escape(name)}:\\s*([^;]+);`, 'm'),
  )
  return match ? match[1].trim() : ''
}

/** The comment on the same line as `--<name>`, e.g. "32 → 48" or "not in Figma". */
export function tokenNote(name: string): string {
  const match = tokenSource.match(
    new RegExp(`^\\s*--${escape(name)}:[^;]+;\\s*/\\*\\s*(.*?)\\s*\\*/`, 'm'),
  )
  return match ? match[1] : ''
}

/** Every token declared as `--<prefix>…`, without the prefix, in file order. */
export function declaredTokens(prefix: string): string[] {
  const names = new Set<string>()
  const pattern = new RegExp(`^\\s*--${escape(prefix)}([a-z0-9-]+):`, 'gm')
  for (const match of tokenSource.matchAll(pattern)) names.add(match[1])
  return [...names]
}

/** rem or px → px, for labels. Anything else comes back unchanged. */
export function toPx(value: string): string {
  const rem = value.match(/^([\d.]+)rem$/)
  if (rem) return `${parseFloat(rem[1]) * 16}px`
  return value
}

/** WCAG contrast ratio between two #rrggbb colours. */
export function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// ── Colours ────────────────────────────────────────────────────────────────

export interface ColourToken {
  /** `--color-<name>` in tokens.css; `bg-<name>`, `text-<name>`, `border-<name>` in markup. */
  name: string
  /** The swatch, drawn with the real utility. */
  swatch: string
  usage: string
}

export interface ColourGroup {
  title: string
  description: string
  tokens: ColourToken[]
}

export const colourGroups: ColourGroup[] = [
  {
    title: 'Brand',
    description:
      'Range is a two-colour brand: near-black ink on white, with a warm cream for emphasis. Photography carries the colour.',
    tokens: [
      {
        name: 'primary',
        swatch: 'bg-primary',
        usage:
          'Text, icons, rules, filled buttons and dark bands. The default for anything that is not a photograph.',
      },
      {
        name: 'accent',
        swatch: 'bg-accent',
        usage:
          'The cream band behind a featured section, and quiet panels. A background only: never text.',
      },
    ],
  },
  {
    title: 'Neutral',
    description:
      'Greys for structure: backgrounds, placeholders, borders and secondary text. Only 600 is dark enough to be text on white.',
    tokens: [
      {
        name: 'neutral-100',
        swatch: 'bg-neutral-100',
        usage: 'The quietest background, a step off white.',
      },
      {
        name: 'neutral-200',
        swatch: 'bg-neutral-200',
        usage: 'The placeholder behind an image while it loads; quiet fills.',
      },
      {
        name: 'neutral-300',
        swatch: 'bg-neutral-300',
        usage: 'Hairlines: dividers and card borders.',
      },
      {
        name: 'neutral-400',
        swatch: 'bg-neutral-400',
        usage: 'Stronger borders, such as a form field at rest.',
      },
      {
        name: 'neutral-500',
        swatch: 'bg-neutral-500',
        usage:
          'Decorative marks and disabled states. Too light for text anyone must read.',
      },
      {
        name: 'neutral-600',
        swatch: 'bg-neutral-600',
        usage: 'Secondary text: teasers, captions, helper text.',
      },
    ],
  },
  {
    title: 'Status',
    description:
      'Form and system feedback. A status colour always travels with an icon or a label, never alone.',
    tokens: [
      {
        name: 'success',
        swatch: 'bg-success',
        usage: 'A confirmed action, such as a sent form.',
      },
      {
        name: 'warning',
        swatch: 'bg-warning',
        usage: 'Something that needs attention but has not failed.',
      },
      {
        name: 'error',
        swatch: 'bg-error',
        usage: 'A failed action or an invalid field.',
      },
    ],
  },
  {
    title: 'Range Best Awards',
    description:
      'A campaign palette for the Range Best Awards pages. It stays on the awards: nothing else on the site uses it.',
    tokens: [
      {
        name: 'awards-dark',
        swatch: 'bg-awards-dark',
        usage: 'The awards hero band and the dark category and nominee cards.',
      },
      {
        name: 'awards-gold',
        swatch: 'bg-awards-gold',
        usage: 'Awards accents: eyebrows, the sparkle, countdown numbers.',
      },
      {
        name: 'awards-rule',
        swatch: 'bg-awards-rule',
        usage: 'The rule joining the awards timeline steps.',
      },
    ],
  },
]

/**
 * Colour by job, for the "Applying colour" page: [token, class, what it does].
 * `white` is Tailwind's own; every other name is a token in tokens.css.
 */
export interface ColourRole {
  title: string
  description: string
  roles: [string, string, string][]
}

export const colourRoles: ColourRole[] = [
  {
    title: 'Surfaces',
    description:
      'What a page is made of. A Range page is white, and changes surface only to mark a change of subject: a cream band for something featured, a dark band for a statement or a call to action.',
    roles: [
      [
        'white',
        'bg-white',
        'The page. Stories, guides and listings all sit on white, so photography sets the colour.',
      ],
      [
        'accent',
        'bg-accent',
        'A featured band or a quiet panel: offers, the advisor callout, a form’s background.',
      ],
      [
        'neutral-100',
        'bg-neutral-100',
        'A background one step off white, where cream would compete with a photograph.',
      ],
      [
        'primary',
        'bg-primary',
        'A dark band: the mission statement, a call to action, the footer.',
      ],
      [
        'neutral-200',
        'bg-neutral-200',
        'The placeholder behind an image while it loads.',
      ],
    ],
  },
  {
    title: 'Text',
    description:
      'Two inks do nearly all the work. Hierarchy comes from the type style, not from more greys.',
    roles: [
      [
        'primary',
        'text-primary',
        'Everything by default: titles, paragraphs, labels, links.',
      ],
      [
        'neutral-600',
        'text-neutral-600',
        'Secondary text: a teaser under a title, a caption, helper text.',
      ],
      [
        'white',
        'text-white',
        'Text on a dark band or over a photograph (with the overlay that keeps it legible).',
      ],
      [
        'neutral-500',
        'text-neutral-500',
        'Placeholder text in a field, and nothing a reader must read.',
      ],
      ['error', 'text-error', 'A validation message under a field.'],
    ],
  },
  {
    title: 'Borders and rules',
    description:
      'Range separates with thin rules and white space instead of boxes. A rule is always one pixel.',
    roles: [
      [
        'primary',
        'border-primary',
        'The editorial rule: above and below a promo row, around an outlined button.',
      ],
      [
        'neutral-300',
        'border-neutral-300',
        'A hairline: dividers between rows, the edge of a card.',
      ],
      ['neutral-400', 'border-neutral-400', 'A form field at rest; a chip.'],
      ['error', 'border-error', 'A field that failed validation.'],
    ],
  },
  {
    title: 'Actions',
    description:
      'A button is ink on paper: filled Primary on a light surface, white on a dark one. There is no separate link or brand colour.',
    roles: [
      [
        'primary',
        'bg-primary',
        'The filled button on white or cream, with white text.',
      ],
      [
        'white',
        'bg-white',
        'The filled button on a dark band or a photograph, with Primary text.',
      ],
      [
        'primary',
        'border-primary',
        'The outlined button, and the arrow-link’s underline.',
      ],
    ],
  },
]

/** Text on a surface, for the contrast table: [name, #rrggbb or a token name]. */
export const contrastInks = [
  'primary',
  'neutral-600',
  'neutral-500',
  'white',
  'error',
  'awards-gold',
]
export const contrastSurfaces = [
  'white',
  'accent',
  'neutral-100',
  'primary',
  'awards-dark',
]

// ── Type styles ────────────────────────────────────────────────────────────

export interface TypeStyle {
  /** The utility, and `--<name>` for the size alone. */
  name: string
  /** The utility plus `uppercase` where the sample shows a caption as designed. */
  sampleClass: string
  usage: string
  sample: string
}

export interface TypeGroup {
  title: string
  description: string
  styles: TypeStyle[]
}

export const typeGroups: TypeGroup[] = [
  {
    title: 'Display',
    description: 'Fields Light. The largest moments: a hero title, a cover.',
    styles: [
      {
        name: 'type-display-1',
        sampleClass: 'type-display-1',
        usage: 'The largest title there is: one per page, on a hero.',
        sample: 'Range',
      },
      {
        name: 'type-display-2',
        sampleClass: 'type-display-2',
        usage: 'A hero title.',
        sample: 'Lisbon',
      },
      {
        name: 'type-display-3',
        sampleClass: 'type-display-3',
        usage: 'A page title.',
        sample: 'The Savoy',
      },
      {
        name: 'type-display-4',
        sampleClass: 'type-display-4',
        usage: 'A section title that leads a page.',
        sample: 'The latest offers',
      },
    ],
  },
  {
    title: 'Heading',
    description:
      'Fields Regular. Titles inside a page: sections, cards, panels.',
    styles: [
      {
        name: 'type-heading-1',
        sampleClass: 'type-heading-1',
        usage: 'A section heading.',
        sample: 'Where to stay',
      },
      {
        name: 'type-heading-2',
        sampleClass: 'type-heading-2',
        usage: 'A sub-section or a large card title.',
        sample: 'Three days in the Andes',
      },
      {
        name: 'type-heading-3',
        sampleClass: 'type-heading-3',
        usage: 'A card title.',
        sample: 'The Harbour Kitchen',
      },
      {
        name: 'type-heading-4',
        sampleClass: 'type-heading-4',
        usage: 'The smallest title: a list item, a small card.',
        sample: 'Best experiences',
      },
    ],
  },
  {
    title: 'Subtitle',
    description:
      'Gibson Book. Supporting lines, and the size most interface text is set in.',
    styles: [
      {
        name: 'type-subtitle-1',
        sampleClass: 'type-subtitle-1',
        usage: 'A large sans-serif statement.',
        sample: 'Start planning',
      },
      {
        name: 'type-subtitle-2',
        sampleClass: 'type-subtitle-2',
        usage: 'A sans-serif section title.',
        sample: 'Start planning your trip',
      },
      {
        name: 'type-subtitle-3',
        sampleClass: 'type-subtitle-3',
        usage: 'Intros, teasers and card descriptions.',
        sample:
          'Where to stay and what to eat, chosen by people who have been.',
      },
      {
        name: 'type-subtitle-4',
        sampleClass: 'type-subtitle-4',
        usage: 'Small print: labels, helper text, metadata.',
        sample:
          'Where to stay and what to eat, chosen by people who have been.',
      },
    ],
  },
  {
    title: 'Body',
    description:
      'Gibson Book. Editorial text, from a pull-out line to a paragraph.',
    styles: [
      {
        name: 'type-body-1',
        sampleClass: 'type-body-1',
        usage: 'A pull quote or a standfirst.',
        sample: 'A story about resilience',
      },
      {
        name: 'type-body-2',
        sampleClass: 'type-body-2',
        usage: 'A lead paragraph.',
        sample: 'A story about resilience, told over three nights by the sea.',
      },
      {
        name: 'type-body-3',
        sampleClass: 'type-body-3',
        usage: 'Article paragraphs.',
        sample: 'A story about resilience, told over three nights by the sea.',
      },
    ],
  },
  {
    title: 'Caption and button',
    description:
      'Gibson Regular, widely spaced. Captions do not force capitals: add the uppercase class for an eyebrow and leave it off for a byline.',
    styles: [
      {
        name: 'type-caption-1',
        sampleClass: 'type-caption-1 uppercase',
        usage: 'The small eyebrow above a title.',
        sample: 'Travel guide',
      },
      {
        name: 'type-caption-2',
        sampleClass: 'type-caption-2 uppercase',
        usage: 'A standard eyebrow or category label.',
        sample: 'Travel guide',
      },
      {
        name: 'type-caption-3',
        sampleClass: 'type-caption-3 uppercase',
        usage: 'A large eyebrow on a hero.',
        sample: 'Travel guide',
      },
      {
        name: 'type-button',
        sampleClass: 'type-button',
        usage: 'The label of a button or a text link.',
        sample: 'Explore all offers',
      },
    ],
  },
]

export interface TypeRecipe {
  font: string
  weight: string
  lineHeight: string
  letterSpacing: string
  /** Figma mobile → desktop size in px, from the comment in tokens.css. */
  size: string
}

const FONT_NAMES: Record<string, string> = {
  'font-primary': 'Fields',
  'font-secondary': 'Gibson',
}
const WEIGHT_NAMES: Record<string, string> = {
  '300': 'Light',
  '400': 'Regular',
}

/** What one `type-*` utility sets, read from its `@utility` block in tokens.css. */
export function typeRecipe(name: string): TypeRecipe {
  const block =
    tokenSource.match(
      new RegExp(`@utility ${escape(name)} \\{([^}]*)\\}`),
    )?.[1] ?? ''
  const prop = (property: string) =>
    block.match(new RegExp(`${property}:\\s*([^;]+);`))?.[1].trim() ?? ''
  const resolve = (value: string) => {
    const variable = value.match(/^var\(--([a-z0-9-]+)\)$/)?.[1]
    return variable ? tokenValue(variable) : value
  }
  const family = prop('font-family').match(/var\(--([a-z-]+)\)/)?.[1] ?? ''
  const weight = prop('font-weight')
  // Gibson 300 is the "Book" weight in Figma.
  const weightName =
    family === 'font-secondary' && weight === '300'
      ? 'Book'
      : (WEIGHT_NAMES[weight] ?? weight)
  const tracking = resolve(prop('letter-spacing'))
  return {
    font: `${FONT_NAMES[family] ?? family} ${weightName}`,
    weight,
    lineHeight: resolve(prop('line-height')),
    letterSpacing:
      tracking === '0' ? '0' : `${+(parseFloat(tracking) * 100).toFixed(1)}%`,
    size: tokenNote(name),
  }
}

// ── Spacing ────────────────────────────────────────────────────────────────

/** The spacing scale: [token, the class that draws the bar, what it is for]. */
export const spacingScale: [string, string, string][] = [
  [
    'sp-2xs',
    'w-sp-2xs',
    'A hairline of air: an icon and its label, two lines of a caption.',
  ],
  ['sp-xs', 'w-sp-xs', 'Inside a small control: a tag, a chip.'],
  ['sp-s', 'w-sp-s', 'An eyebrow and its title; items in a tight row.'],
  ['sp-sm', 'w-sp-sm', 'A title and the line under it.'],
  [
    'sp-m',
    'w-sp-m',
    'The default gap: text blocks in a card, cards on a phone.',
  ],
  ['sp-ml', 'w-sp-ml', 'Padding inside a card; a form’s fields.'],
  [
    'sp-l',
    'w-sp-l',
    'Cards in a grid on desktop; a heading and its content on a phone.',
  ],
  ['sp-xl', 'w-sp-xl', 'Padding inside a panel; groups inside a section.'],
  [
    'sp-2xl',
    'w-sp-2xl',
    'A heading and its content on desktop; sections on a phone.',
  ],
  ['sp-3xl', 'w-sp-3xl', 'Parts of a long page that belong together.'],
  ['sp-4xl', 'w-sp-4xl', 'Inside a full-width statement band on a phone.'],
  ['sp-5xl', 'w-sp-5xl', 'Sections on desktop; inside a statement band.'],
]

/** The scale in three ranges, by what the space separates. */
export const spacingRanges = [
  {
    title: 'Small',
    range: '4 to 12px',
    tokens: ['sp-2xs', 'sp-xs', 'sp-s', 'sp-sm'],
    description:
      'Inside a component: between an icon and its label, an eyebrow and a title, the padding of a tag.',
  },
  {
    title: 'Medium',
    range: '16 to 32px',
    tokens: ['sp-m', 'sp-ml', 'sp-l'],
    description:
      'Between the parts of a component and between components that belong together: card padding, grid gaps, form fields.',
  },
  {
    title: 'Large',
    range: '48 to 160px',
    tokens: ['sp-xl', 'sp-2xl', 'sp-3xl', 'sp-4xl', 'sp-5xl'],
    description:
      'Between blocks of a page. These give an editorial page its pace: generous, and the same from one section to the next.',
  },
]

/** `--spacing-*` tokens that are not steps of the scale: [token, what it is]. */
export const spacingOther: [string, string][] = [
  ['sp-base', 'A second name for sp-m (16px).'],
  ['gutter', 'Page side padding. See Page layout.'],
  ['section', 'Space between sections. See Page layout.'],
  ['section-half', 'Half of section: Section puts it above and below itself.'],
  ['section-header', 'A section heading to its content. See Page layout.'],
  ['page-top', 'Above a page’s first section, under the fixed header.'],
  ['sp-hd', 'Header height on desktop.'],
  ['sp-hd-sm', 'Header height on mobile.'],
  ['sp-logo-w-lg', 'Width of the large logo.'],
  ['sp-logo-h-lg', 'Height of the large logo.'],
  ['sp-scr-320', 'A screen width as a size, e.g. max-w-sp-scr-320.'],
  ['sp-scr-576', 'A screen width as a size.'],
  ['sp-scr-768', 'A screen width as a size.'],
  ['sp-scr-1024', 'A screen width as a size.'],
  ['sp-scr-1240', 'A screen width as a size.'],
  ['sp-scr-1440', 'A screen width as a size.'],
]

/** Layout spacing that changes with the screen. */
export const layoutTokens = [
  {
    name: 'gutter',
    classes: 'px-gutter',
    use: 'Page side padding',
    mobile: '16',
    tablet: '24',
    desktop: '40',
  },
  {
    name: 'section',
    classes: 'py-section, pb-section',
    use: 'Space between sections',
    mobile: '64',
    tablet: '64',
    desktop: '160',
  },
  {
    name: 'section-header',
    classes: 'gap-section-header',
    use: 'A section heading to its content',
    mobile: '32',
    tablet: '32',
    desktop: '64',
  },
]

/** `--container-*`: [token, class, what it holds]. */
export const containers: [string, string, string][] = [
  [
    'content',
    'max-w-content',
    'Page content: the 1440 frame less its two 40px gutters.',
  ],
  ['inset', 'max-w-inset', 'Inset blocks: CTA, newsletter and contact.'],
  ['article', 'max-w-article', 'The text column of a story.'],
]

/** `--breakpoint-*`: [token, what changes there]. */
export const breakpoints: [string, string][] = [
  ['scr-320', 'The smallest phone the site supports.'],
  ['scr-576', 'Large phones.'],
  ['scr-768', 'Tablets. The page gutter grows to 24px.'],
  [
    'scr-1024',
    'Desktop. Page layout switches from its mobile values to its desktop ones.',
  ],
  ['scr-1240', 'Wide desktop.'],
  ['scr-1440', 'The design’s desktop width. Fluid type stops growing here.'],
]

// ── Radius and shadow ──────────────────────────────────────────────────────

/** `--radius-*`: [token, the class that draws it, what it is for]. */
export const radii: [string, string, string][] = [
  [
    'brd-sharp',
    'rounded-brd-sharp',
    'Photographs and full-width bands. The default: Range is square-cornered.',
  ],
  [
    'brd-xxs',
    'rounded-brd-xxs',
    'The smallest details: a checkbox, a tooltip.',
  ],
  ['brd-xs', 'rounded-brd-xs', 'Form fields and small tags.'],
  ['brd-s', 'rounded-brd-s', 'Dropdown panels and small cards.'],
  ['brd-sm', 'rounded-brd-sm', 'Cards and the modal.'],
  ['brd-m', 'rounded-brd-m', 'Feature cards and panels that sit on a band.'],
  ['brd-ml', 'rounded-brd-ml', 'Large panels.'],
  ['brd-lg', 'rounded-brd-lg', 'Oversized panels and callouts.'],
  ['brd-xl', 'rounded-brd-xl', 'The largest decorative corners.'],
  ['brd-round', 'rounded-brd-round', 'Pills, buttons and anything circular.'],
]

/** `--shadow-*`: [token, class, use]. */
export const shadows: [string, string, string][] = [
  ['card', 'shadow-card', 'Cards that sit on a page, dropdowns and the modal.'],
]

// ── Motion ─────────────────────────────────────────────────────────────────

/** `--transition-duration-*`: [token, class, use]. */
export const durations: [string, string, string][] = [
  [
    'fast',
    'duration-fast',
    'Small changes right under the pointer: a filter chip, a menu closing.',
  ],
  [
    'base',
    'duration-base',
    'Hover and focus on small controls; a menu or the modal fading in.',
  ],
  [
    'moderate',
    'duration-moderate',
    'Buttons and links, the arrow nudge, an accordion opening.',
  ],
  [
    'slow',
    'duration-slow',
    'Content that reveals or cross-fades: a rotating phrase, a card expanding.',
  ],
]

/** `--ease-*`: [token, class, use]. */
export const easings: [string, string, string][] = [
  [
    'standard',
    'ease-standard',
    'The default: a `transition-*` utility uses it without being asked.',
  ],
  [
    'expressive',
    'ease-expressive',
    'Movement that travels: a slide changing, a panel arriving. Quick to start, slow to settle.',
  ],
]

/** What moves on a Range page, and how long it takes. */
export const motionPatterns: {
  pattern: string
  changes: string
  timing: string[]
  where: string
}[] = [
  {
    pattern: 'Hover and focus',
    changes: 'Colour, background, border',
    timing: ['duration-moderate', 'duration-base', 'duration-fast'],
    where:
      'Buttons and share links take moderate; carousel arrows and small controls base; filter chips fast.',
  },
  {
    pattern: 'Arrow nudge',
    changes: 'Position',
    timing: ['duration-moderate'],
    where:
      'The arrow of an ArrowLabel slides forward when its link is hovered or focused.',
  },
  {
    pattern: 'Open and close',
    changes: 'Height, chevron rotation',
    timing: ['duration-moderate'],
    where: 'Accordion and the awards FAQs.',
  },
  {
    pattern: 'Menus and the modal',
    changes: 'Opacity, scale',
    timing: ['duration-base', 'duration-fast'],
    where:
      'Base on the way in, fast on the way out: the filter menu, search suggestions, the form modal.',
  },
  {
    pattern: 'Reveal and cross-fade',
    changes: 'Opacity',
    timing: ['duration-slow'],
    where:
      'The rotating phrase in the planning callout, the awards category card expanding.',
  },
  {
    pattern: 'Slides',
    changes: 'Position',
    timing: ['ease-expressive'],
    where:
      'The image gallery and the carousels. Their duration follows the distance travelled, so it is set in the component.',
  },
]
