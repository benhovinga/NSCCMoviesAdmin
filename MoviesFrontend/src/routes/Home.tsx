import useDocumentTitle from "../hooks/useDocumentTitle";
import MovieList from "../components/MovieList";

function Home() {
  useDocumentTitle("Home");

  return <MovieList />;
}

export default Home;
