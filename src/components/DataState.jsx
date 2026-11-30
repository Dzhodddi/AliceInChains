import styles from './DataState.module.scss'

function DataState({ loading, error, loadingText, errorText, onRetry }) {
  if (loading) {
    return (
      <p role="status" className={styles.loading}>
        {loadingText}
      </p>
    )
  }
  if (!error) return null

  return (
    <div role="alert" className={styles.error}>
      <p>
        {errorText}. Перевірте з’єднання з інтернетом і спробуйте ще раз.
      </p>
      {onRetry && (
        <button type="button" className={styles.retry} onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  )
}

export default DataState
