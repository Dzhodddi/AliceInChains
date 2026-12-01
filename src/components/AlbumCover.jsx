import styles from './AlbumCover.module.scss'

const titleSize = (title) => (title.length <= 6 ? 'short' : title.length <= 14 ? 'medium' : 'long')

function AlbumCover({ album, label = album.year, className = '' }) {
  const { bg, fg, accent } = album.colors
  return (
    <div
      className={`${styles.cover} ${className}`}
      style={{ '--cover-bg': bg, '--cover-fg': fg, '--cover-accent': accent }}
      aria-hidden="true"
    >
      <span className={styles.top}>
        <span className={styles.year}>{label}</span>
        <span className={styles.band}>Alice in Chains</span>
      </span>
      <span className={styles.title} data-size={titleSize(album.title)}>
        {album.title}
      </span>
    </div>
  )
}

export default AlbumCover
