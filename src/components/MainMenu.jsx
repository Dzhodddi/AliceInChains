import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { ChevronDown, MenuIcon } from './icons.jsx'
import styles from './MainMenu.module.scss'

const isInside = (pathname, path) => pathname === path || pathname.startsWith(`${path}/`)

function MainMenu({ items }) {
  const { pathname } = useLocation()
  const navRef = useRef(null)
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeAll = () => {
    setOpenSubmenu(null)
    setMobileOpen(false)
  }

  useEffect(() => {
    if (openSubmenu === null && !mobileOpen) return
    const onPointerDown = (e) => {
      if (!navRef.current.contains(e.target)) closeAll()
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAll()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openSubmenu, mobileOpen])

  const linkClass = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`
  const sublinkClass = ({ isActive }) => `${styles.sublink} ${isActive ? styles.active : ''}`

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Головне меню">
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={mobileOpen}
        aria-controls="main-menu"
        onClick={() => setMobileOpen((open) => !open)}
      >
        <MenuIcon /> Меню
      </button>

      <ul id="main-menu" className={styles.list} data-open={mobileOpen}>
        {items.map((item) => (
          <li key={item.label} className={styles.item}>
            {item.children ? (
              <>
                <button
                  type="button"
                  className={`${styles.link} ${item.children.some((child) => isInside(pathname, child.path)) ? styles.active : ''}`}
                  aria-expanded={openSubmenu === item.label}
                  onClick={() => setOpenSubmenu((open) => (open === item.label ? null : item.label))}
                >
                  {item.label} <ChevronDown size={16} />
                </button>
                <ul className={styles.submenu} data-open={openSubmenu === item.label}>
                  {item.children.map((child) => (
                    <li key={child.path}>
                      <NavLink to={child.path} className={sublinkClass} onClick={closeAll}>
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <NavLink to={item.path} end className={linkClass} onClick={closeAll}>
                {item.label}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default MainMenu
