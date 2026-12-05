import MovieList from "../components/MovieList";

function Home() {
  return (
    <>
      <title>{"Home :: " + import.meta.env.VITE_APP_NAME}</title>

      <MovieList />
    </>
  );
}

export default Home;
