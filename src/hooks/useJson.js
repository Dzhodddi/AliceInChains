import { useEffect, useState } from 'react'

function useJson(path) {
  const [result, setResult] = useState({ path: null, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()

    fetch(path, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
        return res.json()
      })
      .then((data) => setResult({ path, data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ path, data: null, error })
      })

    return () => controller.abort()
  }, [path])

  if (result.path !== path) return { data: null, loading: true, error: null }
  return { data: result.data, loading: false, error: result.error }
}

export default useJson
