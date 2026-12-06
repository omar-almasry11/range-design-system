import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import StoryCardGrid from './StoryCardGrid.vue'
import type { StoryCardItem } from './StoryCardGrid.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

const photos = [
  'ecuador-yolandadscobarjimenez-cityscape.jpg',
  'ecuador-yolandadscobarjimenez-manonboat.jpg',
  'ecuador-yolandadscobarjimenez-fruit.jpg',
  'ecuador-yolandadscobarjimenez-ladystanding.jpg',
]

const headlines = [
  ['Quito after dark: plazas, rooftops and late-night markets', 'Ecuador'],
  ['Crossing the estuary at first light', 'Adventure'],
  ['Market mornings: fruit, spice and street coffee', 'Food & Drink'],
  ['Highland weavers and the craft of colour', 'Culture'],
  ['Slow days on the cloud-forest trail', 'Wellness'],
  ['A long weekend among the islands', 'Island Escapes'],
  ['Where the river meets the rainforest', 'Nature'],
]

const stories: StoryCardItem[] = headlines.map(([title, category], i) => ({
  title,
  href: `/stories/story-${i + 1}`,
  image: `${IMAGE_BASE}/${photos[i % photos.length]}`,
  imageAlt: title,
  category,
  authors:
    i === 2 ? ['Range Editors', 'Field Correspondent'] : ['Range Editors'],
}))

const meta = {
  title: 'Features/Stories/StoryCardGrid',
  component: StoryCardGrid,
  tags: ['autodocs'],
  args: {
    items: stories.slice(0, 2),
    variant: 'square',
    columns: 2,
    headingLevel: 'h3',
    hasMore: false,
    loading: false,
  },
  argTypes: {
    items: {
      control: 'object',
      description:
        'Stories: `{ title (HTML), href, image?, imageAlt?, category?, tags?: { label, href? }[], authors?: string[] }`.',
    },
    variant: {
      control: 'inline-radio',
      options: ['square', 'portrait', 'list'],
      description:
        '`square`: square image over the copy. `list`: thumbnail + copy rows with a rule under each.',
    },
    columns: {
      control: 'inline-radio',
      options: [1, 2, 3],
      description:
        'Desktop columns. `square` takes 2 or 3, `list` takes 1 or 2. Mobile is always one column.',
    },
    headingLevel: {
      control: 'inline-radio',
      options: ['h2', 'h3', 'h4'],
      description: 'Heading tag for each story title.',
    },
    insertAfter: {
      control: 'number',
      description:
        'Render the `insert` slot as a full-width row after this many stories.',
    },
    hasMore: {
      control: 'boolean',
      description: 'Show the load-more button (emits `loadMore`).',
    },
    loading: {
      control: 'boolean',
      description: 'Disable the button and show `loadingLabel`.',
    },
    loadMoreLabel: { control: 'text', description: 'Load-more button label.' },
    loadingLabel: {
      control: 'text',
      description: 'Button label while loading.',
    },
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1300px; margin:0 auto; padding:48px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof StoryCardGrid>

export default meta
type Story = StoryObj<typeof meta>

/** Two large square stories — themed blocks, Range Recommends. */
export const Square: Story = {}

/** An author's stories: two per row, wrapping with a 96px row gap. */
export const SquareWrapping: Story = {
  args: { items: stories.slice(0, 4) },
}

/** Three per row — the stories listing. */
export const SquareThreeColumns: Story = {
  args: { items: stories.slice(0, 6), columns: 3, headingLevel: 'h2' },
}

/** Figma's story grid: 4:5 images, Heading 3 titles, three per row. */
export const Portrait: Story = {
  args: { items: stories.slice(0, 6), variant: 'portrait' },
}

/**
 * The /stories listing: portrait cards with linked travel-type tags, the
 * in-page ad (an AdSlot there) after six stories and a load-more button that
 * appends the next page.
 */
export const ListingWithTagsInsertAndLoadMore: Story = {
  render: (args) => ({
    components: { StoryCardGrid },
    setup() {
      const tagged = stories.map(({ category, ...story }) => ({
        ...story,
        tags: [
          { label: category ?? '', href: '/stories?travelTypes=culture' },
          { label: 'Luxury', href: '/stories?travelTypes=luxury' },
        ],
      }))
      const items = ref(tagged.slice(0, 6))
      const loading = ref(false)
      const loadMore = () => {
        loading.value = true
        setTimeout(() => {
          items.value = [...items.value, ...tagged.slice(6)]
          loading.value = false
        }, 600)
      }
      return { args, items, loading, loadMore }
    },
    template: `
      <StoryCardGrid
        v-bind="args"
        :items="items"
        :loading="loading"
        :has-more="items.length < 7"
        @load-more="loadMore"
      >
        <template #insert>
          <div style="height:120px; background:#eee; display:flex; align-items:center; justify-content:center">
            Advertisement
          </div>
        </template>
      </StoryCardGrid>`,
  }),
  args: { variant: 'portrait', headingLevel: 'h2', insertAfter: 6 },
}

/** A single-column list — homepage themed block, a cruise line's ships. */
export const List: Story = {
  args: { items: stories.slice(0, 3), variant: 'list', columns: 1 },
}

/** Two-column list — homepage advice block. */
export const ListTwoColumns: Story = {
  args: { items: stories.slice(0, 4), variant: 'list', columns: 2 },
}

/** No stories: the `empty` slot renders instead of the list. */
export const Empty: Story = {
  render: (args) => ({
    components: { StoryCardGrid },
    setup: () => ({ args }),
    template: `
      <StoryCardGrid v-bind="args">
        <template #empty><p class="type-body-3">No stories match these filters.</p></template>
      </StoryCardGrid>`,
  }),
  args: { items: [] },
}
