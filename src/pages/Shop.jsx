import { NavLink, Outlet } from 'react-router'
import { shopSections } from '../navigation.js'
import styles from './Shop.module.scss'

const tabClass = ({ isActive }) => `${styles.tab} ${isActive ? styles.activeTab : ''}`

function Shop() {
  return (
    <>
      <h1>Магазин</h1>
      <p className={styles.lead}>
        Мерч, квитки на тур 2027 року та альбоми на CD і вінілі. Усе, що ви оберете, потрапляє в один кошик.
      </p>

      <nav className={styles.tabs} aria-label="Розділи магазину">
        {shopSections.map((section) => (
          <NavLink key={section.path} to={section.path} className={tabClass}>
            {section.label}
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </>
  )
}

export default Shop
