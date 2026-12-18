import { useEffect, useState } from 'react'
import { listMediaByCategory } from '../services/mediaService'
import { createSignedUrls } from '../services/storageService'

// Loads a category's photos and attaches a short-lived signed URL to each one (`memory.url`).
// A photo whose URL couldn't be created gets url = null so the gallery can show a placeholder.
export function useCategoryMemories(categoryId) {
  const [result, setResult] = useState({ key: null, data: null, error: null })

  useEffect(() => {
    let active = true

    async function load() {
      const rows = await listMediaByCategory(categoryId)
      const urlByPath = await createSignedUrls(rows.map((row) => row.file_path))
      return rows.map((row) => ({ ...row, url: urlByPath[row.file_path] ?? null }))
    }

    load()
      .then((data) => active && setResult({ key: categoryId, data, error: null }))
      .catch((error) => active && setResult({ key: categoryId, data: null, error }))

    return () => {
      active = false
    }
  }, [categoryId])

  const loading = result.key !== categoryId
  return {
    memories: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
  }
}
