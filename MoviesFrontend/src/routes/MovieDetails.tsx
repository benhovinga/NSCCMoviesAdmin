import { useParams } from "react-router";
import { StarIcon } from "@heroicons/react/20/solid";

import type { Movie } from "../@types/movies";

import useFetch from "../hooks/useFetch";

import { documentTitle } from "../utils/strings";
import { classNames } from "../utils/styles";

function MovieDetails() {
  const { movieId } = useParams();
  const {
    data: movie,
    loading,
    error,
  } = useFetch<Movie>(
    import.meta.env.VITE_MOVIES_API_BASE + "/api/movies/" + movieId,
  );

  // TODO: Use a loading effect
  if (loading) return <p>Loading...</p>;

  // TODO: Build an error page component
  if (error) return <p>Error: {error.message}</p>;

  if (movie)
    return (
      <>
        <title>{documentTitle(movie.title)}</title>

        <div className="bg-white flex-1">
          <div className="pt-6 pb-16 sm:pb-24">
            {/* Movie Details */}
            <div className="mx-auto mt-8 max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
              <div className="lg:grid lg:auto-rows-min lg:grid-cols-12 lg:gap-x-8">
                {/* Displayed above movie poster on mobile display */}
                <div className="lg:col-span-8 lg:col-start-5">
                  <h1 className="text-2xl font-medium text-gray-900">
                    {movie.title}
                  </h1>
                  {/* TODO: Add genre pill */}
                  {/* TODO: Add audience rating pill */}
                  {/* TODO: Add average star rating */}
                </div>

                {/* Movie poster */}
                <div className="mt-8 lg:col-span-4 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0">
                  <img
                    alt={"Poster image for " + movie.title}
                    src={movie.posterUrl}
                    className={"lg:col-span-2 lg:row-span-2 rounded-lg mx-auto"}
                  />
                </div>

                {/* Displayed below movie poster on mobile */}
                <div className="lg:col-span-8">
                  <div className="mt-10 space-y-4 text-sm/6 text-gray-500">
                    <span className="sr-only">Synopsis:</span>
                    {movie.synopsis}
                  </div>

                  {/* Detail Card */}
                  <div className="mt-10">
                    <div className="px-4 sm:px-0">
                      <h3 className="text-base/7 font-semibold text-gray-900">
                        Movie Information
                      </h3>
                    </div>
                    <div className="mt-6 border-t border-gray-100">
                      <dl className="divide-y divide-gray-100">
                        {/* Director */}
                        <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                          <dt className="text-sm/6 font-medium text-gray-900">
                            Director
                          </dt>
                          <dd className="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                            {movie.director}
                          </dd>
                        </div>

                        {/* Producer */}
                        <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                          <dt className="text-sm/6 font-medium text-gray-900">
                            Producer
                          </dt>
                          <dd className="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                            {movie.producer}
                          </dd>
                        </div>

                        {/* Distributor */}
                        <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                          <dt className="text-sm/6 font-medium text-gray-900">
                            Distributor
                          </dt>
                          <dd className="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                            {movie.distributor}
                          </dd>
                        </div>

                        {/* Language */}
                        <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                          <dt className="text-sm/6 font-medium text-gray-900">
                            Original Language
                          </dt>
                          <dd className="mt-1 text-sm/6 text-gray-700 sm:col-span-2 sm:mt-0">
                            {movie.originalLanguage}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="mx-auto mt-8 max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8 lg:mt-16">
              <h2 className="text-lg font-medium text-gray-900">
                Critic reviews
              </h2>

              <div className="mt-6 divide-y divide-gray-200 border-t border-b border-gray-200">
                {movie.criticReviews.map((review) => (
                  <div
                    key={review.criticReviewId}
                    className="py-10 lg:grid lg:grid-cols-12 lg:gap-x-8"
                  >
                    <div className="lg:col-span-8 lg:col-start-5 xl:col-span-9 xl:col-start-4 xl:grid xl:grid-cols-3 xl:items-start xl:gap-x-8">
                      <div className="flex items-center xl:col-span-1">
                        <div className="flex items-center">
                          {[0, 1, 2, 3, 4].map((rating) => (
                            <StarIcon
                              key={rating}
                              aria-hidden="true"
                              className={classNames(
                                review.rating > rating
                                  ? "text-yellow-400"
                                  : "text-gray-200",
                                "size-5 shrink-0",
                              )}
                            />
                          ))}
                        </div>
                        <p className="ml-3 text-sm text-gray-700">
                          {review.rating}
                          <span className="sr-only"> out of 5 stars</span>
                        </p>
                      </div>

                      <div className="mt-4 lg:mt-6 xl:col-span-2 xl:mt-0">
                        <h3 className="text-sm text-gray-900">
                          {review.review}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center text-sm lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:flex-col lg:items-start xl:col-span-3">
                      <p className="font-medium text-gray-900">
                        {review.user.name}
                      </p>
                      <time
                        dateTime={review.createdOn}
                        className="ml-4 border-l border-gray-200 pl-4 text-gray-500 lg:mt-2 lg:ml-0 lg:border-0 lg:pl-0"
                      >
                        {/* TODO: Format date */}
                        {review.createdOn}
                      </time>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
}

export default MovieDetails;
