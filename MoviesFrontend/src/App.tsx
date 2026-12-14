import { prefetchDNS } from "react-dom";
import { BrowserRouter, Route, Routes } from "react-router";

import DefaultLayout from "./layouts/DefaultLayout";

import Home from "./routes/Home";
import MovieDetails from "./routes/MovieDetails";
import NotFound from "./routes/NotFound";


function App() {
  prefetchDNS(import.meta.env.VITE_MOVIES_API_BASE);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="movies/:movieId" element={<MovieDetails />} />
          
          {/* Catch-all route for 404 handling */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
