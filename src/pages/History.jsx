import { useMemo } from 'react'
import useJson from '../hooks/useJson.js'
import DataState from '../components/DataState.jsx'
import styles from './History.module.scss'

const dayMonth = new Intl.DateTimeFormat('uk', { day: 'numeric', month: 'long' })
const monthOnly = new Intl.DateTimeFormat('uk', { month: 'long' })

function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number)
  return (day ? dayMonth : monthOnly).format(new Date(year, month - 1, day || 1))
}

function groupByYear(events) {
  const years = []
  for (const event of events) {
    const last = years.at(-1)
    if (last?.year === event.year) last.events.push(event)
    else years.push({ year: event.year, events: [event] })
  }
  return years
}

function History() {
  const { data: events, loading, error, reload } = useJson('/data/timeline.json')
  const years = useMemo(() => (events ? groupByYear(events) : []), [events])

  return (
    <>
      <h1>Історія</h1>
      <p className={styles.lead}>
        Від знайомства на вечірці в Сіетлі 1987 року до нагороди Музею поп-культури у 2020-му: головні події
        в житті гурту.
      </p>

      <DataState
        loading={loading}
        error={error}
        loadingText="Завантажуємо історію гурту…"
        errorText="Не вдалося завантажити історію"
        onRetry={reload}
      />

      {events && (
        <ol className={styles.timeline}>
          {years.map(({ year, events: yearEvents }) => (
            <li key={year} className={styles.year}>
              <h2 className={styles.yearLabel}>{year}</h2>
              <ol className={styles.events}>
                {yearEvents.map((event) => (
                  <li key={event.title} className={styles.event}>
                    {event.date && (
                      <time className={styles.date} dateTime={event.date}>
                        {formatDate(event.date)}
                      </time>
                    )}
                    <h3 className={styles.title}>{event.title}</h3>
                    <p className={styles.text}>{event.text}</p>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}

export default History
