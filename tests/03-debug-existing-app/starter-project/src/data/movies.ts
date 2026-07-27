import type { Movie } from "../types";

export const movies: Movie[] = [
  {
    id: "afterlight",
    title: "Afterlight",
    genre: "Sci-fi thriller",
    duration: "2h 14m",
    showtime: "19:40",
    rating: "PG-13",
    tagline: "Beyond the last signal",
    posterClass: "poster-afterlight",
  },
  {
    id: "velvet-hour",
    title: "The Velvet Hour",
    genre: "Mystery drama",
    duration: "1h 56m",
    showtime: "21:15",
    rating: "R",
    tagline: "Every secret has a price",
    posterClass: "poster-velvet",
  },
  {
    id: "sunline",
    title: "Sunline",
    genre: "Adventure",
    duration: "2h 06m",
    showtime: "18:20",
    rating: "PG",
    tagline: "Chase the edge of day",
    posterClass: "poster-sunline",
  },
];

const occupiedByMovie: Record<string, string[]> = {
  afterlight: ["A1", "A7", "B3", "C6", "D2", "D7", "E4", "F1"],
  "velvet-hour": ["A2", "B6", "C1", "C8", "D5", "E2", "E7", "F4"],
  sunline: ["A5", "B1", "B8", "C4", "D6", "E3", "F2", "F7"],
};

export const getInitialOccupiedSeats = (movieId: string) =>
  occupiedByMovie[movieId] ?? [];
