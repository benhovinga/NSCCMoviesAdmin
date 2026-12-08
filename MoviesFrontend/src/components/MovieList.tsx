import { Link } from "react-router";
import useFetch from "../hooks/useFetch";
import type { Movie } from "../@types/movies";

function MovieList() {
  const {
    data: movies,
    loading,
    error,
  } = useFetch<Omit<Movie, "criticReviews">[]>(import.meta.env.VITE_MOVIES_API_BASE + "/api/movies");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {movies &&
        movies.map((movie) => (
          <li key={movie.movieId}>
            <Link to={"/movie/" + movie.movieId}>{movie.title}</Link>
          </li>
        ))}
    </ul>
  );
}

export default MovieList;
