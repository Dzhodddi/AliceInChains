import { useEffect, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'
import slides from '../data/slides.json'
import { Pause, Play } from './icons.jsx'
import styles from './HeroSlider.module.scss'

const INTERVAL_MS = 6000
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function subscribeReducedMotion(callback) {
  const query = window.matchMedia(REDUCED_MOTION)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches

function HeroSlider() {
  const [{ index, leaving }, setSlide] = useState({ index: 0, leaving: null })
  const [playing, setPlaying] = useState(null)
  const [paused, setPaused] = useState(false)
  const [firstLoaded, setFirstLoaded] = useState(false)
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion)

  const autoplay = playing ?? !reducedMotion

  const goTo = (target) => setSlide((slide) => (slide.index === target ? slide : { index: target, leaving: slide.index }))

  useEffect(() => {
    if (!autoplay || paused) return
    const timer = setInterval(() => {
      if (!document.hidden) setSlide((slide) => ({ index: (slide.index + 1) % slides.length, leaving: slide.index }))
    }, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [autoplay, paused])

  // the next slide is mounted ahead of time for a smooth fade, but only after the first one has loaded,
  // so it does not compete with the LCP image
  const next = (index + 1) % slides.length
  const mounted = new Set([index, leaving, ...(firstLoaded ? [next] : [])])

  return (
    <section
      className={styles.slider}
      aria-roledescription="carousel"
      aria-label="Фото з концертів"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map(
        (slide, i) =>
          mounted.has(i) && (
            <img
              key={slide.id}
              className={styles.slide}
              data-active={i === index}
              src={slide.src}
              srcSet={`${slide.srcSmall} 800w, ${slide.srcMedium} 1200w, ${slide.src} 1600w`}
              sizes="100vw"
              width="1600"
              height="267"
              alt=""
              fetchPriority={i === index ? 'high' : 'low'}
              onLoad={firstLoaded ? undefined : () => setFirstLoaded(true)}
            />
          ),
      )}
      <div className={styles.tint} />
      <div className={styles.fade} />

      <Link to="/" className={styles.wordmark}>
        Alice in Chains
      </Link>

      <div className={styles.controls}>
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={styles.dot}
            aria-label={`Фото ${i + 1}: ${slide.caption}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
          />
        ))}
        <button
          type="button"
          className={styles.toggle}
          aria-label={autoplay ? 'Зупинити слайдер' : 'Запустити слайдер'}
          onClick={() => setPlaying(!autoplay)}
        >
          {autoplay ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </section>
  )
}

export default HeroSlider
