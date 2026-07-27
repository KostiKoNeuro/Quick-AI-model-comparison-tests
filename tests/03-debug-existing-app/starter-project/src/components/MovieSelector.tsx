import { movies } from "../data/movies";
import { MovieCard } from "./MovieCard";

type MovieSelectorProps = {
  selectedMovieId: string;
  onSelect: (movieId: string) => void;
};

export const MovieSelector = ({
  selectedMovieId,
  onSelect,
}: MovieSelectorProps) => (
  <section className="movie-section" aria-labelledby="movie-heading">
    <div className="section-heading">
      <div>
        <span className="eyebrow">Now showing</span>
        <h1 id="movie-heading">Choose a movie</h1>
        <p className="section-subtitle">
          Three films, one easy booking.
        </p>
      </div>
      <span className="date-chip">Tonight · Jul 26</span>
    </div>
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          selected={selectedMovieId === movie.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  </section>
);
