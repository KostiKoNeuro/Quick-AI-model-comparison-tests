import type { Seat, SeatTier } from "../types";

export const seatPrices: Record<SeatTier, number> = {
  standard: 100,
  premium: 200,
};

export const getSubtotal = (seats: Seat[]) =>
  seats.reduce((total, seat) => total + seatPrices[seat.tier], 0);

export const formatMoney = (amount: number) => `$${amount.toFixed(0)}`;
