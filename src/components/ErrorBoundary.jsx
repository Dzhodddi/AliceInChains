import { Component } from 'react'
import styles from './ErrorBoundary.module.scss'

// React only catches render errors in class components; hooks have no equivalent yet
class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Render error:', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div role="alert" className={styles.fallback}>
        <h1>Щось пішло не так</h1>
        <p>Цю сторінку не вдалося показати через помилку на сайті. Оновіть сторінку або поверніться на головну.</p>
        <div className={styles.actions}>
          <button type="button" className={styles.reload} onClick={() => window.location.reload()}>
            Оновити сторінку
          </button>
          <a href="/">На головну</a>
        </div>
      </div>
    )
  }
}

export default ErrorBoundary
