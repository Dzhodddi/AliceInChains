import { createContext, useContext, useEffect } from 'react'

export const BreadcrumbLabelContext = createContext(() => {})

// detail pages (/members/:id) replace the URL slug in the last crumb with a readable name
export function useBreadcrumbLabel(label) {
  const setLabel = useContext(BreadcrumbLabelContext)

  useEffect(() => {
    if (!label) return
    setLabel(label)
    return () => setLabel(null)
  }, [label, setLabel])
}
