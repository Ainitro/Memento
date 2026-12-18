import { useCallback, useEffect, useState } from 'react'
import { listCategories } from '../services/categoryService'

// Loads the user's categories (one section, or all sections if `section` is omitted).
// Returns { categories, loading, error, reload }.
//
// Pattern used by all data hooks: we remember WHICH request produced the result (`key`).
// If the key doesn't match the current request, we're still loading.
export function useCategories(section) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const key = `${section ?? 'all'}:${reloadCount}`

  useEffect(() => {
    let active = true
    listCategories(section)
      .then((data) => active && setResult({ key, data, error: null }))
      .catch((error) => active && setResult({ key, data: null, error }))
    return () => {
      active = false
    }
  }, [section, key])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])
  const loading = result.key !== key

  return {
    categories: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
    reload,
  }
}
