import type {
  Booking,
  OccupiedSeatStore,
  PersistedSession,
  Seat,
  SeatTier,
} from "../types";

const keys = {
  bookings: "seatrush.bookings",
  occupied: "seatrush.occupied",
  session: "seatrush.session",
};

const read = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = <T,>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const seedBookings: Booking[] = [
  {
    id: "SR-7N2KQ",
    movieId: "velvet-hour",
    movieTitle: "The Velvet Hour",
    seats: ["C4", "C5"],
    total: 200,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  },
  {
    id: "SR-4PX8M",
    movieId: "sunline",
    movieTitle: "Sunline",
    seats: ["E5"],
    total: 200,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 78).toISOString(),
  },
];

export const loadBookings = () => {
  const stored = read<Booking[] | null>(keys.bookings, null);
  if (stored) return stored;
  write(keys.bookings, seedBookings);
  return seedBookings;
};

export const saveBookings = (bookings: Booking[]) =>
  write(keys.bookings, bookings);

export const loadOccupiedSeats = () =>
  read<OccupiedSeatStore>(keys.occupied, {});

export const saveOccupiedSeats = (occupied: OccupiedSeatStore) =>
  write(keys.occupied, occupied);

export const loadSession = () =>
  read<PersistedSession | null>(keys.session, null);

export const saveSession = (
  movieId: string,
  highlightedSeatIds: string[],
  orderSeatIds: string[],
  seats: Seat[],
) => {
  const selectionByTier: Record<SeatTier, string[]> = {
    standard: [],
    premium: [],
  };

  highlightedSeatIds.forEach((seatId) => {
    const seat = seats.find((item) => item.id === seatId);
    if (seat) selectionByTier[seat.tier].push(seatId);
  });

  write<PersistedSession>(keys.session, {
    movieId,
    selectionByTier,
    orderSeatIds,
  });
};

export const restoreHighlightedSeats = (session: PersistedSession | null) => {
  if (!session) return [];

  return Object.values(session.selectionByTier).flatMap((seatIds) =>
    seatIds.length ? [seatIds.at(-1)!] : [],
  );
};
