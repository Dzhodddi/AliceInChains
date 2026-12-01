import { Suspense, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { navigation } from '../navigation.js'
import { BreadcrumbLabelContext } from '../breadcrumbLabel.js'
import HeroSlider from './HeroSlider.jsx'
import MainMenu from './MainMenu.jsx'
import CartLink from './CartLink.jsx'
import Breadcrumbs from './Breadcrumbs.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import styles from './Layout.module.scss'

function Layout() {
  const { pathname } = useLocation()
  const contentRef = useRef(null)
  const [crumbLabel, setCrumbLabel] = useState(null)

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
        <CartLink />
      </header>

      <main id="content" ref={contentRef} className={styles.content} tabIndex={-1}>
        <div className={styles.inner}>
          <Breadcrumbs currentLabel={crumbLabel} />
          <BreadcrumbLabelContext value={setCrumbLabel}>
            {/* outside the keyed boundary, so during navigation the old page stays visible while the next one loads */}
            <Suspense fallback={null}>
              <ErrorBoundary key={pathname}>
                <Outlet />
              </ErrorBoundary>
            </Suspense>
          </BreadcrumbLabelContext>
        </div>
        <footer className={styles.footer}>
          <p>Фан-сайт Alice in Chains. Фото з Wikimedia Commons під вільними ліцензіями.</p>
        </footer>
      </main>
    </>
  )
}

export default Layout
