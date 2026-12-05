import { useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import type { Movie } from "../@types/movies";

function MovieDetails() {
  const { movieId } = useParams();
  const {
    data: movie,
    loading,
    error,
  } = useFetch<Movie>(
    import.meta.env.VITE_MOVIES_API_BASE + "/api/movies/" + movieId,
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  if (movie)
    return (
      <>
        <title>{movie.title + " :: " + import.meta.env.VITE_APP_NAME}</title>
        <h1>{movie.title}</h1>
        <p>{movie.synopsis}</p>
        <pre>{JSON.stringify(movie, null, 2)}</pre>
      </>
    );
}

export default MovieDetails;
