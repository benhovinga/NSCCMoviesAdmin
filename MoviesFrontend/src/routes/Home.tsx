import MovieList from "../components/MovieList";
import useDocumentTitle from "../hooks/useDocumentTitle";

function Home() {
  useDocumentTitle("Home");

  return <MovieList />;
}

export default Home;
