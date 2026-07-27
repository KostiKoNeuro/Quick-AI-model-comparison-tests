import { useEffect, useMemo, useState } from "react";
import { movies } from "../data/movies";
import type {
  Booking,
  BookingStatus,
  OccupiedSeatStore,
  PromoState,
  Seat,
} from "../types";
import { getSubtotal } from "../utils/pricing";
import { createSeatMap } from "../utils/seats";
import {
  loadBookings,
  loadOccupiedSeats,
  loadSession,
  restoreHighlightedSeats,
  saveBookings,
  saveOccupiedSeats,
  saveSession,
} from "../utils/storage";

const emptyPromo: PromoState = {
  code: "",
  applied: false,
  message: "",
  discountAmount: 0,
};

const persistedSession = loadSession();
const initialMovieId =
  movies.find((movie) => movie.id === persistedSession?.movieId)?.id ??
  movies[0].id;

export const useSeatRush = () => {
  const [movieId, setMovieId] = useState(initialMovieId);
  const [occupiedSeats, setOccupiedSeats] = useState<OccupiedSeatStore>(
    loadOccupiedSeats,
  );
  const [highlightedSeatIds, setHighlightedSeatIds] = useState<string[]>(() =>
    restoreHighlightedSeats(persistedSession),
  );
  const [orderSeatIds, setOrderSeatIds] = useState<string[]>(
    () => persistedSession?.orderSeatIds ?? [],
  );
  const [promo, setPromo] = useState<PromoState>(emptyPromo);
  const [bookings, setBookings] = useState<Booking[]>(loadBookings);
  const [bookingStatus, setBookingStatus] =
    useState<BookingStatus>("idle");
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);

  const movie = movies.find((item) => item.id === movieId) ?? movies[0];
  const seats = useMemo(
    () => createSeatMap(movieId, occupiedSeats),
    [movieId, occupiedSeats],
  );

  const orderSeats = useMemo(
    () =>
      orderSeatIds
        .map((seatId) => seats.find((seat) => seat.id === seatId))
        .filter((seat): seat is Seat => Boolean(seat && !seat.occupied)),
    [orderSeatIds, seats],
  );
  const subtotal = getSubtotal(orderSeats);
  const total = Math.max(0, subtotal - promo.discountAmount);

  useEffect(() => {
    saveSession(movieId, highlightedSeatIds, orderSeatIds, seats);
  }, [movieId, highlightedSeatIds, orderSeatIds, seats]);

  useEffect(() => saveBookings(bookings), [bookings]);
  useEffect(() => saveOccupiedSeats(occupiedSeats), [occupiedSeats]);

  const selectMovie = (nextMovieId: string) => {
    setMovieId(nextMovieId);
    setHighlightedSeatIds([]);
    setOrderSeatIds([]);
    setPromo(emptyPromo);
    setSuccessBooking(null);
  };

  const toggleSeat = (seatId: string) => {
    const seat = seats.find((item) => item.id === seatId);
    if (!seat || seat.occupied) return;

    setHighlightedSeatIds((current) => {
      const next = current.includes(seatId)
        ? current.filter((id) => id !== seatId)
        : [...current, seatId];
      setOrderSeatIds(next);
      return next;
    });
    setSuccessBooking(null);
  };

  const updatePromoCode = (code: string) => {
    setPromo((current) => ({
      ...current,
      code,
      message: current.applied ? current.message : "",
    }));
  };

  const applyPromo = () => {
    if (promo.code.trim().toUpperCase() !== "HAMSTER20") {
      setPromo((current) => ({
        ...current,
        applied: false,
        message: "That code isn’t valid. Check it and try again.",
        discountAmount: 0,
      }));
      return;
    }

    if (subtotal === 0) {
      setPromo((current) => ({
        ...current,
        applied: false,
        message: "Choose seats before applying a promo code.",
        discountAmount: 0,
      }));
      return;
    }

    setPromo({
      code: "HAMSTER20",
      applied: true,
      message: "HAMSTER20 applied — you saved 20%.",
      discountAmount: subtotal * 0.2,
    });
  };

  const removePromo = () => setPromo(emptyPromo);

  const bookSeats = async () => {
    if (!orderSeats.length) return;

    const bookingSeats = orderSeats.map((seat) => seat.id);
    const bookingTotal = total;
    const bookingMovie = movie;
    setBookingStatus("submitting");

    await new Promise((resolve) => window.setTimeout(resolve, 700));

    const booking: Booking = {
      id: `SR-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 5)
        .toUpperCase()}`,
      movieId: bookingMovie.id,
      movieTitle: bookingMovie.title,
      seats: bookingSeats,
      total: bookingTotal,
      timestamp: new Date().toISOString(),
    };

    setBookings((current) => [booking, ...current].slice(0, 12));
    setOccupiedSeats((current) => ({
      ...current,
      [bookingMovie.id]: Array.from(
        new Set([...(current[bookingMovie.id] ?? []), ...bookingSeats]),
      ),
    }));
    setHighlightedSeatIds([]);
    setOrderSeatIds([]);
    setPromo(emptyPromo);
    setSuccessBooking(booking);
    setBookingStatus("success");
    window.setTimeout(() => setBookingStatus("idle"), 2200);
  };

  return {
    movie,
    seats,
    highlightedSeatIds,
    orderSeats,
    subtotal,
    total,
    promo,
    bookings,
    bookingStatus,
    successBooking,
    selectMovie,
    toggleSeat,
    updatePromoCode,
    applyPromo,
    removePromo,
    bookSeats,
  };
};
