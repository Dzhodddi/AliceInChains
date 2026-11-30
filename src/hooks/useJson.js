import { useCallback, useEffect, useState } from 'react'

function useJson(path) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const key = `${path}#${attempt}`
  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  useEffect(() => {
    const controller = new AbortController()
    const requestKey = `${path}#${attempt}`

    fetch(path, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
        return res.json()
      })
      .then((data) => setResult({ key: requestKey, data, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        console.error(`Failed to load ${path}:`, error)
        setResult({ key: requestKey, data: null, error })
      })

    return () => controller.abort()
  }, [path, attempt])

  if (result.key !== key) return { data: null, loading: true, error: null, reload }
  return { data: result.data, loading: false, error: result.error, reload }
}

export default useJson
