import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

interface Options {
  /** Space between items on the row; must match the caller's column-gap. */
  gap: number
  /** Narrowest an item is allowed to be on the row (e.g. a tile min-width). */
  minItemWidth?: number
}

// An element's natural one-line width, ignoring any min-width the layout gives
// it. Set and restored synchronously, so nothing paints in between.
function naturalWidth(el: HTMLElement): number {
  const { width, minWidth } = el.style
  el.style.width = 'max-content'
  el.style.minWidth = '0'
  const measured = el.getBoundingClientRect().width
  el.style.width = width
  el.style.minWidth = minWidth
  return measured
}

/**
 * Whether a grid's items fit side by side on one row inside the grid's parent,
 * each at its natural width (labels unwrapped, never under `minItemWidth`) with
 * `gap` between them. All or nothing — the caller keeps its usual columns when
 * this is false, so a row of four never breaks 3 + 1.
 *
 * Re-checked when the parent resizes and once web fonts have loaded, since
 * label widths measured in the fallback font are wrong.
 */
export function useSingleRowWhenFits(grid: Ref<HTMLElement | null>, { gap, minItemWidth = 0 }: Options) {
  const fits = ref(false)
  let observer: ResizeObserver | undefined

  const measure = () => {
    const el = grid.value
    const parent = el?.parentElement
    if (!el || !parent) return

    const items = [...el.children] as HTMLElement[]
    const style = getComputedStyle(parent)
    const available = parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    const needed =
      items.reduce((sum, item) => sum + Math.max(naturalWidth(item), minItemWidth), 0) + gap * (items.length - 1)

    fits.value = items.length > 1 && needed <= available
  }

  onMounted(() => {
    measure()
    document.fonts?.ready.then(measure)
    if (grid.value?.parentElement && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure)
      observer.observe(grid.value.parentElement)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return fits
}
