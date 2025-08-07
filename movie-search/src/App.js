import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from "react-router-dom";

const API_KEY = "3b6814d0"; // Just the key, not the URL
const API_URL = "https://www.omdbapi.com/";
 // Replace with your API key


function SearchPage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query) navigate(`/movie/${query}`);
  };

  return (
    <div className="flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Movie Search</h1>
      <input
        type="text"
        placeholder="Enter movie title"
        className="border p-2 rounded w-64"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white p-2 mt-2 rounded"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
}

function MoviePage() {
  const { title } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}?t=${title}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [title]);

  if (!movie || movie.Response === "False") return <h2>Movie not found</h2>;

  return (
    <div className="flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold">{movie.Title}</h1>
      <img src={movie.Poster} alt={movie.Title} className="mt-2 w-64 h-auto" />
      <p>Release Date: {movie.Released}</p>
      <p>Rating: {movie.imdbRating}</p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/movie/:title" element={<MoviePage />} />
      </Routes>
    </Router>
  );
}
