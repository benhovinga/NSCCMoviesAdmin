import { Link } from "react-router"
import useMovies from "../hooks/useMovies"

function MovieList() {
    const {movies, loading, error} = useMovies();
  
    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>
  
    return (
      <ul>
        {movies.map(movie => (
          <li key={movie.movieId}>
            <Link to={"/movie/" + movie.movieId}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    )
}

export default MovieList
