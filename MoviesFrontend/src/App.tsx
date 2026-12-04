import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./routes/Home";
import MovieDetails from "./routes/MovieDetails";
import { prefetchDNS } from "react-dom";

function App() {
  prefetchDNS(import.meta.env.VITE_MOVIES_API_BASE);

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="movie/:movieId" element={<MovieDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
