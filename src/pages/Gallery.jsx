import { useState } from 'react'
import useJson from '../hooks/useJson.js'
import Lightbox from '../components/Lightbox.jsx'
import styles from './Gallery.module.scss'

const EAGER_TILES = 1

function Gallery() {
  const { data: photos, loading, error } = useJson('/data/gallery.json')
  const [index, setIndex] = useState(null)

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
          <ul className={styles.grid}>
            {photos.map((photo, i) => (
              <li key={photo.id}>
                <button
                  type="button"
                  className={styles.open}
                  style={{ backgroundColor: photo.color }}
                  onClick={() => setIndex(i)}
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

          <Lightbox photos={photos} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
        </>
      )}
    </>
  )
}

export default Gallery
