import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Close } from './icons.jsx'
import styles from './Lightbox.module.scss'

function Lightbox({ photos, index, onChange, onClose }) {
  const dialogRef = useRef(null)
  const photo = index === null ? null : photos[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (photo && !dialog.open) dialog.showModal()
    if (!photo && dialog.open) dialog.close()
  }, [photo])

  useEffect(() => {
    if (index === null) return
    for (const delta of [-1, 1]) {
      const image = new Image()
      image.src = photos[(index + delta + photos.length) % photos.length].full
    }
  }, [index, photos])

  const step = (delta) => onChange((index + delta + photos.length) % photos.length)

  function handleKeyDown(e) {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      aria-label="Перегляд фото"
    >
      {photo && (
        <>
          <div className={styles.bar}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => dialogRef.current.close()}
              aria-label="Закрити"
            >
              <Close />
            </button>
            <span className={styles.counter}>
              {index + 1} з {photos.length}
            </span>
          </div>

          <figure className={styles.figure}>
            <div className={styles.stage}>
              <img
                key={photo.id}
                className={styles.image}
                src={photo.full}
                width={photo.fullWidth}
                height={photo.fullHeight}
                alt={photo.caption}
              />
            </div>
            <figcaption className={styles.caption}>
              <p>{photo.caption}</p>
              <p className={styles.credit}>
                Автор: {photo.author}. Ліцензія:{' '}
                {photo.licenseUrl ? (
                  <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                    {photo.license}
                  </a>
                ) : (
                  photo.license
                )}
                .{' '}
                <a href={photo.source} target="_blank" rel="noreferrer">
                  Сторінка фото на Wikimedia Commons
                </a>
              </p>
            </figcaption>
          </figure>

          <button
            type="button"
            className={`${styles.iconButton} ${styles.prev}`}
            onClick={() => step(-1)}
            aria-label="Попереднє фото"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.next}`}
            onClick={() => step(1)}
            aria-label="Наступне фото"
          >
            <ChevronRight size={28} />
          </button>
        </>
      )}
    </dialog>
  )
}

export default Lightbox
