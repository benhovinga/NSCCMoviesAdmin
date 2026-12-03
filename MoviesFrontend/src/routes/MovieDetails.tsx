import { useParams } from "react-router";

import useDocumentTitle from "../hooks/useDocumentTitle";

function MovieDetails() {
  const { movieId } = useParams();
  useDocumentTitle("Movie: " + movieId)

  return <div>Movie: {movieId}</div>
}

export default MovieDetails
