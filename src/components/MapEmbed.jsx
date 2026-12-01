import { useState } from 'react'
import styles from './MapEmbed.module.scss'

// the iframe loads only after a click, so the page makes no third-party requests until the user asks for the map
function MapEmbed({ lat, lon, title, zoom = 17 }) {
  const [shown, setShown] = useState(false)
  const delta = 0.006
  const bbox = [lon - delta, lat - delta / 2, lon + delta, lat + delta / 2].map((n) => n.toFixed(4)).join(',')
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`
  const fullUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`

  return (
    <figure className={styles.map}>
      <div className={styles.frame}>
        {shown ? (
          <iframe ref={(node) => node?.focus()} src={embedUrl} title={title} loading="lazy" referrerPolicy="no-referrer" />
        ) : (
          <button type="button" className={styles.placeholder} onClick={() => setShown(true)}>
            <span className={styles.pin} aria-hidden="true" />
            Показати мапу
            <span className={styles.note}>Завантажиться з OpenStreetMap</span>
          </button>
        )}
      </div>
      <figcaption>
        <a href={fullUrl} target="_blank" rel="noreferrer">
          Відкрити в OpenStreetMap
        </a>{' '}
        © учасники OpenStreetMap
      </figcaption>
    </figure>
  )
}

export default MapEmbed
