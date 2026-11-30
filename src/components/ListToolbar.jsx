import { useId } from 'react'
import { ChevronDown } from './icons.jsx'
import styles from './ListToolbar.module.scss'

export function ListToolbar({ label, children }) {
  return (
    <form role="search" aria-label={label} className={styles.toolbar} onSubmit={(e) => e.preventDefault()}>
      {children}
    </form>
  )
}

export function SearchField({ label, value, onChange, placeholder }) {
  const id = useId()
  return (
    <div className={`${styles.field} ${styles.search}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export function ListSummary({ ref, text, isFiltered, onReset }) {
  return (
    <div ref={ref} className={styles.summary} tabIndex={-1}>
      <p role="status">{text}</p>
      {isFiltered && (
        <button type="button" className={styles.reset} onClick={onReset}>
          Скинути пошук і фільтри
        </button>
      )}
    </div>
  )
}

export function SelectField({ label, value, onChange, options }) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.select}>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} />
      </div>
    </div>
  )
}
