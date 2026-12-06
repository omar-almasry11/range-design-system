/**
 * Keeps an accordion's own header in view when it toggles.
 *
 * Expanding a panel grows the page below it, and the browser's scroll
 * anchoring compensates by pushing the viewport down — so the content that
 * just opened lands above the fold and the visitor has to scroll back up to
 * reach it. Pulling the panel's header to the top fixes that, and makes the
 * header the anchor node so the rest of the growth stops moving anything.
 *
 * On close, `nearest` is a no-op while the panel is already in view and only
 * steps in when collapsing would otherwise strand the visitor mid-page. That
 * one is instant: a smooth scroll racing a collapse transition produces a
 * down-then-up bounce (the same thing awards-voting-pillar.vue notes).
 *
 * Callers should give the element a `scroll-margin-top` so it clears the
 * site's fixed header — 140px desktop / 100px mobile matches the rest of the
 * awards pages.
 */
export function revealAccordionPanel(el: HTMLElement | null | undefined, open: boolean) {
  if (!el) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({
    behavior: open && !reduced ? 'smooth' : 'auto',
    block: open ? 'start' : 'nearest',
  })
}
