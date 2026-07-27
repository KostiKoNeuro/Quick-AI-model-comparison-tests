import type { Movie } from "../types";

type MovieCardProps = {
  movie: Movie;
  selected: boolean;
  onSelect: (movieId: string) => void;
};

export const MovieCard = ({
  movie,
  selected,
  onSelect,
}: MovieCardProps) => (
  <button
    className={`movie-card ${selected ? "movie-card-selected" : ""}`}
    type="button"
    aria-pressed={selected}
    onClick={() => onSelect(movie.id)}
  >
    <span className={`movie-poster ${movie.posterClass}`} aria-hidden="true">
      <span className="poster-grain" />
      <span className="poster-letter">{movie.title.charAt(0)}</span>
    </span>
    <span className="movie-copy">
      <span className="movie-time">{movie.showtime}</span>
      <strong>{movie.title}</strong>
      <span>
        {movie.genre} · {movie.duration}
      </span>
    </span>
    <span className="movie-check" aria-hidden="true">
      {selected ? "✓" : "→"}
    </span>
  </button>
);
