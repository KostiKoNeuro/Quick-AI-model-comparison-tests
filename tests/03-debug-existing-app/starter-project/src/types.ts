export type SeatTier = "standard" | "premium";

export type Movie = {
  id: string;
  title: string;
  genre: string;
  duration: string;
  showtime: string;
  rating: string;
  tagline: string;
  posterClass: string;
};

export type Seat = {
  id: string;
  row: string;
  number: number;
  tier: SeatTier;
  occupied: boolean;
};

export type Booking = {
  id: string;
  movieId: string;
  movieTitle: string;
  seats: string[];
  total: number;
  timestamp: string;
};

export type BookingStatus = "idle" | "submitting" | "success";

export type PromoState = {
  code: string;
  applied: boolean;
  message: string;
  discountAmount: number;
};

export type PersistedSession = {
  movieId: string;
  selectionByTier: Record<SeatTier, string[]>;
  orderSeatIds: string[];
};

export type OccupiedSeatStore = Record<string, string[]>;
