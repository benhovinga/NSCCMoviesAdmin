import { useEffect, useState } from "react"
import type { Movie } from "../@types/movies"

function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMovies = async () => {
      const url = import.meta.env.VITE_API_BASE_URL + '/movies';
      try {
        const response = await fetch(url)
        if (!response.ok) throw new Error("Network response was not ok")
        const data = await response.json()
        setMovies(data)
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

    fetchMovies()
  }, [])
  
  return {movies, loading, error}
}

export default useMovies
