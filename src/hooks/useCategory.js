import { useEffect, useState } from 'react'
import { getCategory } from '../services/categoryService'

// Loads ONE category. `category` is null (with no error) if it doesn't exist or isn't yours.
export function useCategory(categoryId) {
  const [result, setResult] = useState({ key: null, data: null, error: null })

  useEffect(() => {
    let active = true
    getCategory(categoryId)
      .then((data) => active && setResult({ key: categoryId, data, error: null }))
      .catch((error) => active && setResult({ key: categoryId, data: null, error }))
    return () => {
      active = false
    }
  }, [categoryId])

  const loading = result.key !== categoryId
  return {
    category: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
  }
}
