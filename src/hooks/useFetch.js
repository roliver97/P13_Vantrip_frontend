import { useState } from 'react'

export const useFetch = (minLoadingTime = 800, initialLoading = true) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(initialLoading)
  const [error, setError] = useState(null)

  const simulateFetch = () => {
    setLoading(true)
    setError(null)
    const timer = setTimeout(() => {
      setLoading(false)
    }, minLoadingTime)

    return () => clearTimeout(timer)
  }

  const executeFetch = async (fetchFunction) => {
    if (!fetchFunction) return

    try {
      setLoading(true)
      setError(null)
      await new Promise((resolve) => setTimeout(resolve, minLoadingTime))
      const result = await fetchFunction()
      setData(result)
      setLoading(false)
      return result
    } catch (error) {
      setError(error.message || 'Unknown error while loading data')
      setLoading(false)
    }
  }

  return { data, loading, error, setError, executeFetch, simulateFetch }
}
