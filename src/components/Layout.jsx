import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { navigation } from '../navigation.js'
import HeroSlider from './HeroSlider.jsx'
import MainMenu from './MainMenu.jsx'
import Breadcrumbs from './Breadcrumbs.jsx'
import styles from './Layout.module.scss'

function Layout() {
  const { pathname } = useLocation()
  const contentRef = useRef(null)

  // the content block is the scroll container, not the window
  useEffect(() => {
    contentRef.current?.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a href="#content" className={styles.skip}>
        Перейти до вмісту
      </a>

      <header className={styles.top}>
        <HeroSlider />
        <MainMenu items={navigation} />
      </header>

      <main id="content" ref={contentRef} className={styles.content} tabIndex={-1}>
        <div className={styles.inner}>
          <Breadcrumbs />
          <Outlet />
        </div>
        <footer className={styles.footer}>
          <p>Неофіційний фан-сайт Alice in Chains. Фото з Wikimedia Commons під вільними ліцензіями.</p>
        </footer>
      </main>
    </>
  )
}

export default Layout
