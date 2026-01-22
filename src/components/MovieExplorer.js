import { useState } from "react";
import MovieCard from "./MovieCard";

const moviesData = [
  {
    id: 1,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.6
  },
  {
    id: 2,
    title: "Star Wars: A New Hope",
    year: 1977,
    genre: "Sci-Fi",
    rating: 8.6
  },
  {
    id: 3,
    title: "The Star",
    year: 2017,
    genre: "Animation",
    rating: 6.1
  }
];

function MovieExplorer() {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = movie => {
    setFavorites(prev =>
      prev.find(m => m.id === movie.id)
        ? prev.filter(m => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  return (
    <div className="movie-wrapper">
      <h2>Movie Explorer</h2>
      <p className="subtitle">
        Search, filter, and favorite movies. Designed for a single-page React
        component structure.
      </p>

      <div className="search-row">
        <input
          type="text"
          placeholder="Search movies (e.g. 'Interstellar', 'Star')"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button onClick={() => setSearch("")}>Reset</button>
      </div>
      

      <p className="hint">
        {search === "" && "No input → show hint"}
        {search !== "" && filteredMovies.length === 0 &&
          "No match → show empty state"}
      </p>

      <div className="movie-layout">
        {/* LEFT SIDE */}
        <div>
          <h3>Matching Movies</h3>

          {filteredMovies.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFav={favorites.some(f => f.id === movie.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}

          {search !== "" && filteredMovies.length === 0 && (
            <p>No movies found</p>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div>
          <h3>Favorite Movies</h3>

          {favorites.length === 0 && (
            <p className="empty">
              You haven't added any favorites yet.
            </p>
          )}

          {favorites.map(movie => (
            <div key={movie.id} className="fav-item">
              ❤️ {movie.title} ({movie.year})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieExplorer;


