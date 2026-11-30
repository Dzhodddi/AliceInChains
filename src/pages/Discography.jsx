import { useRef } from 'react'
import { Link } from 'react-router'
import useJson from '../hooks/useJson.js'
import DataState from '../components/DataState.jsx'
import useListControls from '../hooks/useListControls.js'
import AlbumCover from '../components/AlbumCover.jsx'
import Pagination from '../components/Pagination.jsx'
import { ListSummary, ListToolbar, SearchField, SelectField } from '../components/ListToolbar.jsx'
import { ALBUM_TYPES } from '../albumTypes.js'
import styles from './Discography.module.scss'

const collator = new Intl.Collator('uk', { sensitivity: 'base' })
const plural = new Intl.PluralRules('uk')
const ALBUM_WORDS = { one: 'альбом', few: 'альбоми', many: 'альбомів', other: 'альбому' }

const SORTS = {
  old: (a, b) => a.releaseDate.localeCompare(b.releaseDate),
  new: (a, b) => b.releaseDate.localeCompare(a.releaseDate),
  title: (a, b) => collator.compare(a.title, b.title),
}
const SORT_OPTIONS = [
  { value: 'old', label: 'Від перших' },
  { value: 'new', label: 'Від нових' },
  { value: 'title', label: 'За назвою' },
]
const FILTERS = { type: (album) => album.type }
const searchText = (album) => [album.title, ...album.tracks.map((track) => track.title)].join(' ')

function matchedTrack(album, query) {
  const q = query.trim().toLocaleLowerCase('uk')
  if (!q || album.title.toLocaleLowerCase('uk').includes(q)) return null
  return album.tracks.find((track) => track.title.toLocaleLowerCase('uk').includes(q))
}

function Discography() {
  const { data: albums, loading, error, reload } = useJson('/data/albums.json')
  const list = useListControls(albums, { searchText, filters: FILTERS, sorts: SORTS })
  const resultsRef = useRef(null)

  const changePage = (page) => {
    list.setPage(page)
    resultsRef.current?.scrollIntoView({ block: 'start' })
    resultsRef.current?.focus({ preventScroll: true })
  }

  const count = list.results.length

  return (
    <>
      <h1>Дискографія</h1>
      <p>Студійні альбоми, міні-альбоми та концертний запис гурту з 1990 по 2018 рік.</p>

      <DataState
        loading={loading}
        error={error}
        loadingText="Завантажуємо альбоми…"
        errorText="Не вдалося завантажити дискографію"
        onRetry={reload}
      />

      {albums && (
        <>
          <ListToolbar label="Пошук у дискографії">
            <SearchField
              label="Пошук"
              placeholder="Назва альбому чи пісні"
              value={list.query}
              onChange={list.setQuery}
            />
            <SelectField
              label="Тип"
              value={list.filters.type}
              onChange={(value) => list.setFilter('type', value)}
              options={[
                { value: '', label: 'Усі записи' },
                ...list.filterOptions.type.map((type) => ({ value: type, label: ALBUM_TYPES[type] ?? type })),
              ]}
            />
            <SelectField label="Порядок" value={list.sort} onChange={list.setSort} options={SORT_OPTIONS} />
          </ListToolbar>

          <ListSummary
            ref={resultsRef}
            text={
              count > 0
                ? `Знайдено ${count} ${ALBUM_WORDS[plural.select(count)]}`
                : 'Немає альбомів за цим запитом. Спробуйте іншу назву або інший тип.'
            }
            isFiltered={list.isFiltered}
            onReset={list.reset}
          />

          <ul className={styles.grid} data-stale={list.isStale}>
            {list.pageItems.map((album) => {
              const track = matchedTrack(album, list.query)
              return (
                <li key={album.id}>
                  <Link to={`/discography/${album.id}`} className={styles.card}>
                    <AlbumCover album={album} />
                    <h2 className={styles.title}>{album.title}</h2>
                    <p className={styles.meta}>
                      {album.year}, {ALBUM_TYPES[album.type]?.toLocaleLowerCase('uk')}
                    </p>
                    {track && <p className={styles.match}>Є пісня «{track.title}»</p>}
                  </Link>
                </li>
              )
            })}
          </ul>

          <Pagination page={list.page} pageCount={list.pageCount} onChange={changePage} label="Сторінки дискографії" />
        </>
      )}
    </>
  )
}

export default Discography
