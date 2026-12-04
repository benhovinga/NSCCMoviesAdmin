import { useParams } from "react-router";

import useDocumentTitle from "../hooks/useDocumentTitle";
import useFetch from "../hooks/useFetch";
import type { Movie } from "../@types/movies";
import { useEffect, useState } from "react";

function MovieDetails() {
  const { movieId } = useParams();
  const {
    data: movie,
    loading,
    error,
  } = useFetch<Movie>(
    import.meta.env.VITE_MOVIES_API_BASE + "/api/movies/" + movieId,
  );
  const [documentTitle, setDocumentTitle] = useState("Loading");

  useDocumentTitle(documentTitle);

  useEffect(() => {
    if (movie) setDocumentTitle(movie.title);
  }, [movie]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  if (movie)
    return (
      <>
        <h1>{movie.title}</h1>
        <p>{movie.synopsis}</p>
      </>
    );
}

export default MovieDetails;
