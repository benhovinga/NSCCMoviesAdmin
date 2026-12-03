import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './routes/Home'
import MovieDetails from './routes/MovieDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="movie/:movieId" element={<MovieDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
