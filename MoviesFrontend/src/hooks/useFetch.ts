import { useEffect, useState } from "react"

function useFetch<T>(url: string) {
    const [data, setData] = useState<T | undefined>(undefined)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
  
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch(url)
          if (!response.ok) throw new Error("Network response was not ok")
          const data = await response.json()
          setData(data)
        } catch (err) {
          if (err instanceof Error) {
            setError(err.message)
          } else {
            setError("An unknown error occurred.")
          }
        } finally {
          setLoading(false)
        }
      }
  
      fetchData()
    }, [url])
    
    return {data, loading, error}
}

export default useFetch
