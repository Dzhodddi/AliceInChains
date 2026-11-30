import { Link, useLocation } from 'react-router'
import { findTrail } from '../navigation.js'
import styles from './Breadcrumbs.module.scss'

function Breadcrumbs({ currentLabel }) {
  const { pathname } = useLocation()
  const trail = findTrail(pathname)
  if (!trail) return null

  if (currentLabel && !trail.at(-1).path) trail[trail.length - 1] = { label: currentLabel }

  return (
    <nav aria-label="Хлібні крихти" className={styles.breadcrumbs}>
      <ol>
        <li>
          <Link to="/">Головна</Link>
        </li>
        {trail.map((crumb, i) => {
          const isLast = i === trail.length - 1
          return (
            <li key={`${i}-${crumb.label}`}>
              {isLast ? (
                <span aria-current="page">{crumb.label}</span>
              ) : crumb.path ? (
                <Link to={crumb.path}>{crumb.label}</Link>
              ) : (
                <span>{crumb.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
