function MovieCard({ movie, isFav, toggleFavorite }) {
  return (
    <div className="movie-card-ui">
      <div>
        <h4>{movie.title}</h4>
        <p className="meta">
          {movie.year} · {movie.genre}
        </p>
      </div>

      <div className="right">
        <span className="rating">⭐ {movie.rating}</span>
        <button onClick={() => toggleFavorite(movie)}>
          {isFav ? "❤️ Favorited" : "🤍 Favorite"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
