/**
 * Trigger button look.
 * - `solid`: black full-width pill (the original CTA modal, v1/v2).
 * - `arrow`: white pill with large Gibson label and a long arrow (v3/v4).
 * - `large`: CtaButton `large` (the advisor "Connect with me" modal).
 */
export type CtaModalFormVariant = 'solid' | 'arrow' | 'large'

/**
 * Dialog heading treatment.
 * - `plain`: bold heading, grey body copy (v1/v2/v4/advisor).
 * - `display`: Fields heading-1 title, Gibson subtitle copy (v3).
 */
export type CtaModalHeaderStyle = 'plain' | 'display'

/**
 * Dialog width. `wide` (52rem) suits the longer multi-column trip-planning
 * forms; `default` is Tailwind's `max-w-xl` (36rem).
 */
export type CtaModalSize = 'default' | 'wide'

/** When js.hsforms.net is loaded and the form rendered. */
export type CtaModalLoadOn = 'click' | 'mount'

/**
 * Everything about the modal except its trigger label. CtaBanner accepts this
 * shape as its `modal` prop, so a banner can open a form without a slot.
 */
export interface CtaModalFormOptions {
  /** HubSpot form GUID. */
  formId: string
  /** HubSpot portal (account) id. Defaults to the Range portal. */
  portalId?: string
  /** Dialog heading. Rendered as HTML. */
  title?: string
  /** Copy above the form. Rendered as HTML; omitted when empty. */
  description?: string
  variant?: CtaModalFormVariant
  headerStyle?: CtaModalHeaderStyle
  size?: CtaModalSize
  /**
   * HubSpot field name → value, written once the form is ready, and the
   * field's wrapper hidden (e.g. the advisor's `advisor_email`).
   */
  hiddenFields?: Record<string, string>
  loadOn?: CtaModalLoadOn
}
