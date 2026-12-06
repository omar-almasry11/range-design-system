import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Book from '../Book.vue'
import BookGrid from '../BookGrid.vue'

const guides = [
  {
    title: 'London',
    href: '/travel-guides/london',
    image: 'https://example.com/london.jpg',
  },
  { title: 'Paris', href: '/travel-guides/paris' },
]

describe('BookGrid', () => {
  it('renders a book per item, filling the grid cells', () => {
    const wrapper = mount(BookGrid, { props: { items: guides, columns: 4 } })

    expect(wrapper.classes()).toContain('grid')
    expect(wrapper.attributes('style')).toContain('--book-grid-columns: 4')
    const books = wrapper.findAllComponents(Book)
    expect(books).toHaveLength(2)
    expect(books[0].attributes('style')).toContain('--book-width: 100%')
    expect(books.map((book) => book.attributes('href'))).toEqual([
      '/travel-guides/london',
      '/travel-guides/paris',
    ])
  })

  it('keeps books at a named size in sized columns', () => {
    const wrapper = mount(BookGrid, {
      props: { items: guides, columns: 3, size: 'md' },
    })
    expect(wrapper.classes()).toContain(
      'scr-768:grid-cols-[repeat(3,var(--book-grid-size))]',
    )
    expect(wrapper.attributes('style')).toContain('--book-grid-size: 196px')
    expect(wrapper.attributes('style')).toContain('--book-grid-columns: 3')
  })

  it('stands books at a fixed width on the shelf', () => {
    const wrapper = mount(BookGrid, {
      props: { items: guides, layout: 'shelf', shelfBookWidth: 160 },
    })
    expect(wrapper.classes()).toContain('flex')
    expect(wrapper.classes()).not.toContain('grid')
    expect(wrapper.findComponent(Book).attributes('style')).toContain(
      '--book-width: 160px',
    )
  })

  it('renders nothing without items', () => {
    expect(mount(BookGrid).find('ul').exists()).toBe(false)
  })
})
