import { Link } from 'react-router'
import useJson from '../hooks/useJson.js'
import DataState from '../components/DataState.jsx'
import AlbumCover from '../components/AlbumCover.jsx'
import { ALBUM_TYPES } from '../albumTypes.js'
import styles from './Home.module.scss'

const SECTIONS = [
  { path: '/history', title: 'Історія', text: 'Від знайомства на вечірці 1987 року до наших днів.' },
  { path: '/members', title: 'Учасники', text: 'Нинішній склад і ті, хто грав у гурті раніше.' },
  { path: '/discography', title: 'Дискографія', text: 'Усі альбоми й міні-альбоми з треклистами.' },
  { path: '/gallery', title: 'Галерея', text: 'Фото з концертів і промо-зйомок 1988–2023 років.' },
]

function latest(albums) {
  return albums.reduce((last, album) => (album.releaseDate > last.releaseDate ? album : last))
}

function Home() {
  const { data: band, loading, error, reload } = useJson('/data/band.json')
  const { data: albums, loading: albumsLoading } = useJson('/data/albums.json')
  const album = albums?.length ? latest(albums) : null

  // everything below the title waits for both files, otherwise the blocks arriving later push the sections list down (CLS)
  if (loading || albumsLoading) {
    return (
      <>
        <h1 className={styles.title}>Фан-сайт Alice in Chains</h1>
        <div className={styles.pending}>
          <DataState loading loadingText="Завантажуємо інформацію про гурт…" />
        </div>
      </>
    )
  }

  return (
    <>
      <h1 className={styles.title}>Фан-сайт Alice in Chains</h1>

      <DataState
        error={error}
        errorText="Не вдалося завантажити інформацію про гурт"
        onRetry={reload}
      />

      {band && (
        <>
          <p className={styles.lead}>{band.intro}</p>

          <dl className={styles.facts}>
            <div>
              <dt>Заснований</dt>
              <dd>
                {band.formed}, {band.origin.split(',')[0]}
              </dd>
            </div>
            <div>
              <dt>Номінацій на «Греммі»</dt>
              <dd>{band.stats.grammyNominations}</dd>
            </div>
            <div>
              <dt>Синглів на 1-му місці Mainstream Rock</dt>
              <dd>{band.stats.mainstreamRockNumberOnes}</dd>
            </div>
            <div>
              <dt>Продано записів у США</dt>
              <dd>{band.stats.riaaCertifiedRecords}</dd>
            </div>
          </dl>
        </>
      )}

      {album && (
        <section className={styles.latest} aria-labelledby="latest-album">
          <AlbumCover album={album} className={styles.cover} />
          <div>
            <h2 id="latest-album">Останній альбом</h2>
            <p className={styles.albumTitle} lang="en">
              {album.title}
            </p>
            <p className={styles.albumMeta}>
              {ALBUM_TYPES[album.type]}, {album.year}
            </p>
            <p>{album.description}</p>
            <Link to={`/discography/${album.id}`}>Треклист і подробиці</Link>
          </div>
        </section>
      )}

      <nav className={styles.sections} aria-labelledby="sections-title">
        <h2 id="sections-title">Розділи сайту</h2>
        <ul>
          {SECTIONS.map((section) => (
            <li key={section.path}>
              <Link to={section.path} className={styles.section}>
                <span className={styles.sectionTitle}>{section.title}</span>
                <span className={styles.sectionText}>{section.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export default Home
