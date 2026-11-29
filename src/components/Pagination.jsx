import { ChevronLeft, ChevronRight } from './icons.jsx'
import styles from './Pagination.module.scss'

function pageList(page, count) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  const pages = new Set([1, page - 1, page, page + 1, count].filter((n) => n >= 1 && n <= count))
  const sorted = [...pages].sort((a, b) => a - b)
  return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1] > 1 ? ['gap', n] : [n]))
}

function Pagination({ page, pageCount, onChange, label = 'Сторінки' }) {
  if (pageCount <= 1) return null

  return (
    <nav className={styles.pagination} aria-label={label}>
      <button
        type="button"
        className={styles.step}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft size={18} /> <span className={styles.stepText}>Попередня</span>
      </button>

      <ol className={styles.pages}>
        {pageList(page, pageCount).map((n, i) =>
          n === 'gap' ? (
            <li key={`gap-${i}`} className={styles.gap} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={n}>
              <button
                type="button"
                className={styles.page}
                aria-current={n === page ? 'page' : undefined}
                aria-label={`Сторінка ${n}`}
                onClick={() => onChange(n)}
              >
                {n}
              </button>
            </li>
          ),
        )}
      </ol>

      <button
        type="button"
        className={styles.step}
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        <span className={styles.stepText}>Наступна</span> <ChevronRight size={18} />
      </button>
    </nav>
  )
}

export default Pagination
