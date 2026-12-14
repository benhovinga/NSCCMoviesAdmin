import { type MovieSummary } from "../@types/movies";
import useFetch from "../hooks/useFetch";
import { documentTitle } from "../utils/strings";
import PosterGrid from "../components/PosterGrid";

function Home() {
  const {
    data: movies,
    loading,
    error,
  } = useFetch<MovieSummary[]>(
    import.meta.env.VITE_MOVIES_API_BASE + "/api/movies/summaries",
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  if (movies) {
    return (
      <>
        <title>{documentTitle("Home")}</title>

        <div className="bg-white flex-1">
          <div className="pt-6 pb-16 sm:pb-24">
            <div className="mx-auto mt-8 max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
              <PosterGrid movies={movies} />
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default Home;
