import { useRef } from 'react'
import useJson from '../hooks/useJson.js'
import useListControls from '../hooks/useListControls.js'
import DataState from '../components/DataState.jsx'
import QuickAdd from '../components/QuickAdd.jsx'
import Pagination from '../components/Pagination.jsx'
import { ListSummary, ListToolbar, SearchField, SelectField } from '../components/ListToolbar.jsx'
import { formatPrice } from '../cart/cartContext.js'
import styles from './Shop.module.scss'

const dayFormat = new Intl.DateTimeFormat('uk', { day: 'numeric' })
const monthFormat = new Intl.DateTimeFormat('uk', { month: 'short' })
const timeFormat = new Intl.DateTimeFormat('uk', { weekday: 'long', hour: '2-digit', minute: '2-digit' })
const fullFormat = new Intl.DateTimeFormat('uk', { day: 'numeric', month: 'long', year: 'numeric' })
const plural = new Intl.PluralRules('uk')
const CONCERT_WORDS = { one: 'концерт', few: 'концерти', many: 'концертів', other: 'концерту' }

const SORTS = {
  date: (a, b) => a.date.localeCompare(b.date),
  cheap: (a, b) => a.price - b.price,
  expensive: (a, b) => b.price - a.price,
}
const SORT_OPTIONS = [
  { value: 'date', label: 'За датою' },
  { value: 'cheap', label: 'Спершу дешевші' },
  { value: 'expensive', label: 'Спершу дорожчі' },
]
const FILTERS = { country: (concert) => concert.country }
const searchText = (concert) => `${concert.city} ${concert.venue} ${concert.country}`

function ShopTickets() {
  const { data: concerts, loading, error, reload } = useJson('/data/tickets.json')
  const list = useListControls(concerts, { searchText, filters: FILTERS, sorts: SORTS })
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
        loadingText="Завантажуємо розклад туру…"
        errorText="Не вдалося завантажити розклад туру"
        onRetry={reload}
      />

      {concerts && (
        <>
          <ListToolbar label="Пошук концертів">
            <SearchField label="Пошук" placeholder="Місто чи зала" value={list.query} onChange={list.setQuery} />
            <SelectField
              label="Країна"
              value={list.filters.country}
              onChange={(value) => list.setFilter('country', value)}
              options={[
                { value: '', label: 'Усі країни' },
                ...list.filterOptions.country.map((country) => ({ value: country, label: country })),
              ]}
            />
            <SelectField label="Порядок" value={list.sort} onChange={list.setSort} options={SORT_OPTIONS} />
          </ListToolbar>

          <ListSummary
            ref={resultsRef}
            text={
              count > 0
                ? `Знайдено ${count} ${CONCERT_WORDS[plural.select(count)]}`
                : 'Немає концертів за цим запитом. Спробуйте інше місто або країну.'
            }
            isFiltered={list.isFiltered}
            onReset={list.reset}
          />

          <ul className={styles.concerts} data-stale={list.isStale}>
            {list.pageItems.map((concert) => {
              const date = new Date(concert.date)
              return (
                <li key={concert.id} className={styles.concert} data-sold-out={concert.soldOut}>
                  <time dateTime={concert.date} className={styles.date}>
                    <span className={styles.day}>{dayFormat.format(date)}</span>
                    <span>{monthFormat.format(date)}</span>
                  </time>
                  <div className={styles.place}>
                    <h2 className={styles.city}>{concert.city}</h2>
                    <p>
                      {concert.venue}, {concert.country}
                    </p>
                    <p className={styles.when}>{timeFormat.format(date)}</p>
                  </div>
                  <p className={styles.price}>{formatPrice(concert.price)}</p>
                  <QuickAdd
                    kind="ticket"
                    id={concert.id}
                    title={`Квиток: ${concert.city}, ${fullFormat.format(date)}`}
                    variants={[{ id: null, label: '', price: concert.price }]}
                    disabled={concert.soldOut}
                    disabledText="Розпродано"
                  />
                </li>
              )
            })}
          </ul>

          <Pagination page={list.page} pageCount={list.pageCount} onChange={changePage} label="Сторінки розкладу" />
        </>
      )}
    </>
  )
}

export default ShopTickets
