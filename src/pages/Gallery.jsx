import { useRef, useState } from 'react'
import useJson from '../hooks/useJson.js'
import useListControls from '../hooks/useListControls.js'
import Lightbox from '../components/Lightbox.jsx'
import Pagination from '../components/Pagination.jsx'
import { ListToolbar, SearchField, SelectField } from '../components/ListToolbar.jsx'
import styles from './Gallery.module.scss'

const EAGER_TILES = 1
const collator = new Intl.Collator('uk', { sensitivity: 'base' })

const SORTS = {
  new: (a, b) => b.year - a.year,
  old: (a, b) => a.year - b.year,
  author: (a, b) => collator.compare(a.author, b.author),
}
const SORT_OPTIONS = [
  { value: 'new', label: 'Від нових' },
  { value: 'old', label: 'Від старих' },
  { value: 'author', label: 'За автором' },
]
const FILTERS = { year: (photo) => photo.year }
const searchText = (photo) => `${photo.caption} ${photo.author}`

function Gallery() {
  const { data: photos, loading, error } = useJson('/data/gallery.json')
  const list = useListControls(photos, { searchText, filters: FILTERS, sorts: SORTS })
  const [index, setIndex] = useState(null)
  const resultsRef = useRef(null)

  const changePage = (page) => {
    list.setPage(page)
    resultsRef.current?.scrollIntoView({ block: 'start' })
    resultsRef.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <h1>Галерея</h1>
      <p>Концерти й промо-фото гурту з 1988 по 2023 рік. Натисніть на фото, щоб відкрити його повністю.</p>

      {loading && <p role="status">Завантажуємо фото…</p>}
      {error && (
        <p role="alert">
          Не вдалося завантажити галерею ({error.message}). Перевірте з’єднання й оновіть сторінку.
        </p>
      )}

      {photos && (
        <>
          <ListToolbar label="Пошук у галереї">
            <SearchField
              label="Пошук"
              placeholder="Подія, місто чи автор фото"
              value={list.query}
              onChange={list.setQuery}
            />
            <SelectField
              label="Рік"
              value={list.filters.year}
              onChange={(value) => list.setFilter('year', value)}
              options={[{ value: '', label: 'Усі роки' }, ...list.filterOptions.year.map((year) => ({ value: year, label: year }))]}
            />
            <SelectField label="Порядок" value={list.sort} onChange={list.setSort} options={SORT_OPTIONS} />
          </ListToolbar>

          <div ref={resultsRef} className={styles.summary} tabIndex={-1}>
            <p role="status">
              {list.results.length > 0
                ? `Знайдено ${list.results.length} фото`
                : 'Немає фото за цим запитом. Спробуйте інше слово або інший рік.'}
            </p>
            {list.isFiltered && (
              <button type="button" className={styles.reset} onClick={list.reset}>
                Скинути пошук і фільтри
              </button>
            )}
          </div>

          <ul className={styles.grid} data-stale={list.isStale}>
            {list.pageItems.map((photo, i) => (
              <li key={photo.id}>
                <button
                  type="button"
                  className={styles.open}
                  style={{ backgroundColor: photo.color }}
                  onClick={() => setIndex(list.pageOffset + i)}
                >
                  <img
                    src={photo.thumb}
                    srcSet={`${photo.thumb} 1x, ${photo.thumb2x} 2x`}
                    width="300"
                    height="300"
                    alt={photo.caption}
                    loading={i < EAGER_TILES ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                </button>
                <p className={styles.caption} aria-hidden="true">
                  {photo.caption}
                </p>
              </li>
            ))}
          </ul>

          <Pagination page={list.page} pageCount={list.pageCount} onChange={changePage} label="Сторінки галереї" />

          <Lightbox photos={list.results} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
        </>
      )}
    </>
  )
}

export default Gallery
