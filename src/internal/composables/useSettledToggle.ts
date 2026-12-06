import { onBeforeUnmount, ref, watch, type Ref } from 'vue'

/**
 * Mirrors a toggle, but only once the element it animates has finished
 * moving.
 *
 * Meant for the label on an accordion trigger: swapping "Show Categories"
 * for "Show Less" the instant it's clicked reads as a glitch while the panel
 * is still opening, so the label should follow the panel rather than lead
 * it. Drive the panel's own open/closed CSS from the original ref, and the
 * trigger's text and chevron from the one this returns.
 *
 * `transitionend` is the trigger, so this stays in step with whatever
 * duration the CSS happens to use — there's no number to keep in sync. The
 * timeout is only a safety net for the cases where that event never arrives:
 * prefers-reduced-motion, a panel that's display:none, or a transition
 * interrupted in a way that skips the event. Its length is read back out of
 * the computed style for the same reason.
 */
export function useSettledToggle(
  isOpen: Ref<boolean>,
  panelEl: Ref<HTMLElement | null>,
  property = 'grid-template-rows',
) {
  const settled = ref(isOpen.value)
  let teardown: (() => void) | null = null

  const finish = () => {
    teardown?.()
    teardown = null
    // Read the live value rather than whatever it was when the watcher ran:
    // a second click mid-animation should settle on the current state.
    settled.value = isOpen.value
  }

  watch(
    isOpen,
    () => {
      teardown?.()

      const el = panelEl.value
      if (!el) {
        settled.value = isOpen.value
        return
      }

      const onEnd = (event: TransitionEvent) => {
        // The panel transitions more than one property, and children have
        // transitions of their own that bubble through here.
        if (event.target !== el || event.propertyName !== property) return
        finish()
      }

      const timer = window.setTimeout(finish, transitionMs(el) + 100)
      el.addEventListener('transitionend', onEnd)

      teardown = () => {
        el.removeEventListener('transitionend', onEnd)
        window.clearTimeout(timer)
      }
    },
    // post so the class is already on the element and the computed style
    // below reflects the transition that's actually about to run.
    { flush: 'post' },
  )

  onBeforeUnmount(() => teardown?.())

  return settled
}

function transitionMs(el: HTMLElement): number {
  const style = window.getComputedStyle(el)
  const toMs = (value: string) =>
    value.split(',').map((part) => {
      const n = parseFloat(part) || 0
      return part.includes('ms') ? n : n * 1000
    })

  const durations = toMs(style.transitionDuration)
  const delays = toMs(style.transitionDelay)
  return Math.max(0, ...durations.map((d, i) => d + (delays[i] ?? 0)))
}
