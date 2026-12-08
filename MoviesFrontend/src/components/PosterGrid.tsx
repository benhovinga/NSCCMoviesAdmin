import { Link } from "react-router";
import type { Movie } from "../@types/movies";

export type PosterGridProps = {
  movies: Pick<
    Movie,
    "movieId" | "title" | "posterUrl" | "audienceRating" | "genre"
  >[];
};

function PosterGrid({ movies }: PosterGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
      {movies.map((movie) => (
        <Link
          key={movie.movieId}
          to={"/movie/" + movie.movieId}
          className="group"
        >
          <img
            alt={movie.title}
            src={movie.posterUrl}
            className="aspect-2/3 w-full overflow-hidden rounded-lg object-cover group-hover:opacity-75"
          />
          <div className="mt-4 flex items-center justify-between text-base font-medium text-gray-900">
            <h3>{movie.title}</h3>
            <p>{movie.audienceRating.title}</p>
          </div>
          <p className="mt-1 text-sm text-gray-500 italic">
            {movie.genre.title}
          </p>
        </Link>
      ))}
    </div>
  );
}

export default PosterGrid;
