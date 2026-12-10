import { Link } from "react-router";
import type { MovieSummary } from "../@types/movies";
import RatingStars from "./RatingStars";

export type PosterGridProps = {
  movies: MovieSummary[];
};

function PosterGrid({ movies }: PosterGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-5 xl:gap-x-8">
      {movies.map((movie) => (
        <Link
          key={movie.movieId}
          to={"/movies/" + movie.movieId}
          className="group"
        >
          <img
            alt={movie.title}
            src={movie.posterUrl}
            className="aspect-2/3 w-full overflow-hidden rounded-lg object-cover group-hover:opacity-75"
          />
          <div className="mt-4 font-medium text-gray-900">
            <h3>{movie.title}</h3>
          </div>
          <div className="my-2">
            <RatingStars rating={movie.averageCriticRating} />
          </div>
          <p className="mt-1 text-sm text-gray-500 italic">
            {movie.audienceRating} &mdash; {movie.genre}
          </p>
        </Link>
      ))}
    </div>
  );
}

export default PosterGrid;
