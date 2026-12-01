import { Link, useParams } from 'react-router'
import useJson from '../hooks/useJson.js'
import DataState from '../components/DataState.jsx'
import { useBreadcrumbLabel } from '../breadcrumbLabel.js'
import AlbumCover from '../components/AlbumCover.jsx'
import BuyBox from '../components/BuyBox.jsx'
import { ALBUM_TYPES } from '../albumTypes.js'
import NotFound from './NotFound.jsx'
import styles from './AlbumDetail.module.scss'

const fullDate = new Intl.DateTimeFormat('uk', { day: 'numeric', month: 'long', year: 'numeric' })

function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number)
  return fullDate.format(new Date(year, month - 1, day))
}

function AlbumDetail() {
  const { id } = useParams()
  const { data: albums, loading, error, reload } = useJson('/data/albums.json')
  const album = albums?.find((item) => item.id === id)
  useBreadcrumbLabel(album?.title ?? (albums ? 'Не знайдено' : null))

  if (loading || error) {
    return (
      <DataState
        loading={loading}
        error={error}
        loadingText="Завантажуємо альбом…"
        errorText="Не вдалося завантажити альбом"
        onRetry={reload}
      />
    )
  }
  if (!album) {
    return (
      <NotFound
        title="Альбом не знайдено"
        text="Такого запису немає в дискографії. Подивіться всі альбоми на сторінці «Дискографія»."
      />
    )
  }

  return (
    <article className={styles.album}>
      <div className={styles.side}>
        <AlbumCover album={album} className={styles.cover} />
        <BuyBox
          key={album.id}
          kind="album"
          id={album.id}
          title={album.title}
          variants={album.formats}
          variantLabel="Формат"
        />
      </div>

      <div className={styles.info}>
        <p className={styles.type}>{ALBUM_TYPES[album.type]}</p>
        <h1 className={styles.title} lang="en">
          {album.title}
        </h1>

        <dl className={styles.facts}>
          <dt>Дата виходу</dt>
          <dd>
            <time dateTime={album.releaseDate}>{formatDate(album.releaseDate)}</time>
          </dd>
          <dt>Лейбл</dt>
          <dd>{album.label}</dd>
          <dt>{album.producers.length > 1 ? 'Продюсери' : 'Продюсер'}</dt>
          <dd>{album.producers.join(', ')}</dd>
          <dt>Тривалість</dt>
          <dd>{album.length}</dd>
        </dl>

        <p className={styles.description}>{album.description}</p>
      </div>

      <section className={styles.tracks} aria-labelledby="tracklist">
        <h2 id="tracklist">Треки</h2>
        <ol className={styles.tracklist}>
          {album.tracks.map((track) => (
            <li key={track.n} className={styles.track}>
              <span className={styles.number}>{track.n}</span>
              <span className={styles.trackTitle}>
                <span lang="en">{track.title}</span>
                {(track.note || track.hidden) && (
                  <span className={styles.note}>{track.note ?? 'прихований трек'}</span>
                )}
              </span>
              <span className={styles.duration}>{track.duration}</span>
            </li>
          ))}
        </ol>
      </section>

      <Link to="/discography" className={styles.back}>
        Уся дискографія
      </Link>
    </article>
  )
}

export default AlbumDetail
