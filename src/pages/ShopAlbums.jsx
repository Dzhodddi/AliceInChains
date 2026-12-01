import { Link } from 'react-router'
import useJson from '../hooks/useJson.js'
import DataState from '../components/DataState.jsx'
import AlbumCover from '../components/AlbumCover.jsx'
import QuickAdd from '../components/QuickAdd.jsx'
import { formatPrice } from '../cart/cartContext.js'
import { ALBUM_TYPES } from '../albumTypes.js'
import styles from './Shop.module.scss'

const lowestPrice = (album) => Math.min(...album.formats.map((format) => format.price))

function ShopAlbums() {
  const { data: albums, loading, error, reload } = useJson('/data/albums.json')

  if (loading || error) {
    return (
      <DataState
        loading={loading}
        error={error}
        loadingText="Завантажуємо альбоми…"
        errorText="Не вдалося завантажити альбоми"
        onRetry={reload}
      />
    )
  }

  return (
    <ul className={`${styles.grid} ${styles.spaced}`}>
      {albums.map((album) => (
        <li key={album.id} className={styles.tile}>
          <Link to={`/discography/${album.id}`} className={styles.coverLink} tabIndex={-1} aria-hidden="true">
            <AlbumCover album={album} />
          </Link>
          <h2 className={styles.name}>
            <Link to={`/discography/${album.id}`}>{album.title}</Link>
          </h2>
          <p className={styles.description}>
            {album.year}, {ALBUM_TYPES[album.type]?.toLocaleLowerCase('uk')}
          </p>
          <p className={styles.price}>від {formatPrice(lowestPrice(album))}</p>
          <QuickAdd kind="album" id={album.id} title={album.title} variants={album.formats} variantLabel="Формат" />
        </li>
      ))}
    </ul>
  )
}

export default ShopAlbums
