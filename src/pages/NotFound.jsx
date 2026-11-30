import { Link } from 'react-router'
import styles from './NotFound.module.scss'

const LINKS = [
  { path: '/', label: 'Головна' },
  { path: '/members', label: 'Учасники' },
  { path: '/discography', label: 'Дискографія' },
  { path: '/gallery', label: 'Галерея' },
]

function NotFound({ title = 'Сторінку не знайдено', text = 'Можливо, посилання застаріло або в адресі помилка.' }) {
  return (
    <section className={styles.notFound}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1>{title}</h1>
      <p>{text}</p>
      <ul className={styles.links}>
        {LINKS.map((link) => (
          <li key={link.path}>
            <Link to={link.path}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NotFound
