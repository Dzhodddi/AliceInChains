import { useDeferredValue, useMemo } from 'react'
import { useSearchParams } from 'react-router'

const EMPTY = []
const NO_FILTERS = {}
const collator = new Intl.Collator('uk', { numeric: true, sensitivity: 'base' })

const normalize = (text) => text.toLocaleLowerCase('uk').trim()

// searchText, filters and sorts must be defined outside the component, or the memos recompute every render
function useListControls(items, { searchText, filters = NO_FILTERS, sorts, pageSize = 10 }) {
  const [params, setParams] = useSearchParams()
  const list = items ?? EMPTY
  const sortKeys = Object.keys(sorts)
  const filterNames = Object.keys(filters)

  const query = params.get('q') ?? ''
  const deferredQuery = useDeferredValue(query)
  const sort = sorts[params.get('sort')] ? params.get('sort') : sortKeys[0]

  const filterOptions = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(filters).map(([name, getValue]) => [
          name,
          [...new Set(list.map((item) => String(getValue(item))))].sort(collator.compare),
        ]),
      ),
    [list, filters],
  )

  const filterValues = Object.fromEntries(
    filterNames.map((name) => {
      const value = params.get(name) ?? ''
      return [name, filterOptions[name].includes(value) ? value : '']
    }),
  )
  const activeKey = new URLSearchParams(Object.entries(filterValues).filter(([, value]) => value)).toString()

  const results = useMemo(() => {
    const words = normalize(deferredQuery).split(/\s+/).filter(Boolean)
    const active = [...new URLSearchParams(activeKey)]

    return list
      .filter((item) => active.every(([name, value]) => String(filters[name](item)) === value))
      .filter((item) => {
        if (!words.length) return true
        const text = normalize(searchText(item))
        return words.every((word) => text.includes(word))
      })
      .toSorted(sorts[sort])
  }, [list, deferredQuery, activeKey, filters, searchText, sorts, sort])

  const pageCount = Math.max(1, Math.ceil(results.length / pageSize))
  const requestedPage = Number.parseInt(params.get('page'), 10)
  const page = Number.isInteger(requestedPage) ? Math.min(Math.max(requestedPage, 1), pageCount) : 1
  const pageItems = results.slice((page - 1) * pageSize, page * pageSize)

  const update = (changes, { keepPage = false, replace = true } = {}) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        for (const [key, value] of Object.entries(changes)) {
          if (value === '' || value == null) next.delete(key)
          else next.set(key, value)
        }
        if (!keepPage) next.delete('page')
        return next
      },
      { replace },
    )
  }

  return {
    query,
    setQuery: (value) => update({ q: value }),
    filters: filterValues,
    filterOptions,
    setFilter: (name, value) => update({ [name]: value }, { replace: false }),
    sort,
    sortKeys,
    setSort: (value) => update({ sort: value === sortKeys[0] ? '' : value }, { replace: false }),
    reset: () => update(Object.fromEntries(['q', 'sort', ...filterNames].map((key) => [key, ''])), { replace: false }),
    isFiltered: query !== '' || Object.values(filterValues).some(Boolean),
    isStale: query !== deferredQuery,
    page,
    pageCount,
    pageSize,
    setPage: (value) => update({ page: value === 1 ? '' : value }, { keepPage: true, replace: false }),
    results,
    pageItems,
    pageOffset: (page - 1) * pageSize,
  }
}

export default useListControls
