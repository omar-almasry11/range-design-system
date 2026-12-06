/**
 * The data behind Getting Started/Component index. The list of components,
 * their category, how many variants Storybook shows and whether they have
 * unit tests are read from the files themselves, so the page cannot fall
 * behind.
 */

export interface ComponentEntry {
  name: string
  /** `Content`, or `Features / Awards`. */
  category: string
  /** Where the component's page is in Storybook. */
  href: string
  variants: number
  tested: boolean
}

const kebab = (text: string) =>
  text
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** The entries, from each story file's text and the list of test files. */
export function buildEntries(
  storyFiles: Record<string, string>,
  testFiles: string[],
): ComponentEntry[] {
  const tested = new Set(
    testFiles.map((path) => path.replace(/^.*\/|\.test\.[jt]s$/g, '')),
  )
  return Object.entries(storyFiles)
    .map(([path, text]) => {
      const name = path.replace(/^.*\/|\.stories\.ts$/g, '')
      // The meta's title: sample data above it may have a `title` of its own.
      const title =
        text.match(/const meta[^]*?^\s*title: '([^']+)'/m)?.[1] ?? ''
      const stories = [...text.matchAll(/^export const (\w+): Story\b/gm)]
      // Storybook's id for a title: lower case, no camel-case split.
      const id = kebab(title.toLowerCase())
      return {
        name,
        category: title.split('/').slice(0, -1).join(' / '),
        href: text.includes("'autodocs'")
          ? `./?path=/docs/${id}--docs`
          : `./?path=/story/${id}--${kebab(stories[0]?.[1] ?? '')}`,
        variants: stories.length,
        tested: tested.has(name),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

export const components: ComponentEntry[] = buildEntries(
  import.meta.glob<string>('../*.stories.ts', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
  Object.keys(import.meta.glob('../__tests__/*.test.{js,ts}')),
)
