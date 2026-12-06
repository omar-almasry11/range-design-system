// Matching for the on-page searches (Travel Guides, Hotels, Advisors), so they
// all behave the same way:
//
// - HTML, case and accents are ignored: "cote" finds "Côte d'Azur".
// - Each word typed must match the start of a word in the searched fields,
//   in any order: "au" finds Auckland but not Nassau, "york" finds New York
//   City, and "banff fairmont" finds Fairmont Banff Springs.
// - Punctuation counts as a word break: "azur" finds "Côte d'Azur".
// - Regex characters in the query are matched literally.

/** Visible text in a comparable form: tags stripped, accents folded, lowercase. */
export const toSearchText = (value: string | null | undefined): string =>
  (value ?? '')
    .replace(/<[^>]*>/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** True when the query has something to search for. */
export const hasSearchQuery = (query: string | null | undefined): boolean =>
  toSearchText(query) !== ''

/**
 * Builds a matcher for one query, to run over many items. An empty query
 * matches everything.
 */
export function createSearchMatcher(query: string | null | undefined) {
  const words = toSearchText(query).split(' ').filter(Boolean)
  const patterns = words.map((word) => new RegExp(`(^|[^a-z0-9])${escapeRegExp(word)}`))

  return (...fields: Array<string | null | undefined>): boolean => {
    if (!patterns.length) return true
    const text = fields.map(toSearchText).join(' ')
    return patterns.every((pattern) => pattern.test(text))
  }
}
