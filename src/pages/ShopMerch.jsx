import { useRef } from 'react'
import useJson from '../hooks/useJson.js'
import useListControls from '../hooks/useListControls.js'
import DataState from '../components/DataState.jsx'
import AlbumCover from '../components/AlbumCover.jsx'
import QuickAdd from '../components/QuickAdd.jsx'
import Pagination from '../components/Pagination.jsx'
import { ListSummary, ListToolbar, SearchField, SelectField } from '../components/ListToolbar.jsx'
import { formatPrice } from '../cart/cartContext.js'
import styles from './Shop.module.scss'

const CATEGORIES = { clothes: 'Одяг', prints: 'Постери', accessories: 'Аксесуари' }
const collator = new Intl.Collator('uk', { sensitivity: 'base' })
const plural = new Intl.PluralRules('uk')
const ITEM_WORDS = { one: 'товар', few: 'товари', many: 'товарів', other: 'товару' }

const SORTS = {
  featured: () => 0,
  cheap: (a, b) => a.price - b.price,
  expensive: (a, b) => b.price - a.price,
  title: (a, b) => collator.compare(a.title, b.title),
}
const SORT_OPTIONS = [
  { value: 'featured', label: 'Рекомендовані' },
  { value: 'cheap', label: 'Спершу дешевші' },
  { value: 'expensive', label: 'Спершу дорожчі' },
  { value: 'title', label: 'За назвою' },
]
const FILTERS = { category: (item) => item.category }
const searchText = (item) => `${item.title} ${item.description}`

const variantsOf = (item) =>
  item.sizes
    ? item.sizes.map((size) => ({ id: size, label: size, price: item.price }))
    : [{ id: null, label: '', price: item.price }]

function ShopMerch() {
  const { data: merch, loading, error, reload } = useJson('/data/merch.json')
  const list = useListControls(merch, { searchText, filters: FILTERS, sorts: SORTS })
  const resultsRef = useRef(null)

  const changePage = (page) => {
    list.setPage(page)
    resultsRef.current?.scrollIntoView({ block: 'start' })
    resultsRef.current?.focus({ preventScroll: true })
  }

  const count = list.results.length

  return (
    <>
      <DataState
        loading={loading}
        error={error}
        loadingText="Завантажуємо мерч…"
        errorText="Не вдалося завантажити мерч"
        onRetry={reload}
      />

      {merch && (
        <>
          <ListToolbar label="Пошук мерчу">
            <SearchField label="Пошук" placeholder="Футболка, постер…" value={list.query} onChange={list.setQuery} />
            <SelectField
              label="Категорія"
              value={list.filters.category}
              onChange={(value) => list.setFilter('category', value)}
              options={[
                { value: '', label: 'Усі товари' },
                ...list.filterOptions.category.map((id) => ({ value: id, label: CATEGORIES[id] ?? id })),
              ]}
            />
            <SelectField label="Порядок" value={list.sort} onChange={list.setSort} options={SORT_OPTIONS} />
          </ListToolbar>

          <ListSummary
            ref={resultsRef}
            text={
              count > 0
                ? `Знайдено ${count} ${ITEM_WORDS[plural.select(count)]}`
                : 'Немає товарів за цим запитом. Спробуйте іншу назву або категорію.'
            }
            isFiltered={list.isFiltered}
            onReset={list.reset}
          />

          <ul className={styles.grid} data-stale={list.isStale}>
            {list.pageItems.map((item) => (
              <li key={item.id} className={styles.tile}>
                <AlbumCover album={item} label={CATEGORIES[item.category]} />
                <h2 className={styles.name}>{item.title}</h2>
                <p className={styles.description}>{item.description}</p>
                <p className={styles.price}>{formatPrice(item.price)}</p>
                <QuickAdd kind="merch" id={item.id} title={item.title} variants={variantsOf(item)} variantLabel="Розмір" />
              </li>
            ))}
          </ul>

          <Pagination page={list.page} pageCount={list.pageCount} onChange={changePage} label="Сторінки мерчу" />
        </>
      )}
    </>
  )
}

export default ShopMerch
