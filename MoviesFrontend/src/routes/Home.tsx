import MovieList from "../components/MovieList";
import { documentTitle } from "../utils/strings";

function Home() {
  return (
    <>
      <title>{documentTitle("Home")}</title>
      
      {/* TODO: Everything */}
      <MovieList />
    </>
  );
}

export default Home;
