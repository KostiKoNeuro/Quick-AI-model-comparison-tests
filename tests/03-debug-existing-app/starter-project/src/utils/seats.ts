import { getInitialOccupiedSeats } from "../data/movies";
import type { OccupiedSeatStore, Seat } from "../types";

const rows = ["A", "B", "C", "D", "E", "F"];

export const createSeatMap = (
  movieId: string,
  bookedSeats: OccupiedSeatStore,
): Seat[] => {
  const occupied = new Set([
    ...getInitialOccupiedSeats(movieId),
    ...(bookedSeats[movieId] ?? []),
  ]);

  return rows.flatMap((row) =>
    Array.from({ length: 8 }, (_, index) => {
      const id = `${row}${index + 1}`;
      return {
        id,
        row,
        number: index + 1,
        tier: row === "E" || row === "F" ? "premium" : "standard",
        occupied: occupied.has(id),
      };
    }),
  );
};
