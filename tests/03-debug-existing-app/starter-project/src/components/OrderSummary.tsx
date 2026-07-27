import type {
  BookingStatus,
  Movie,
  PromoState,
  Seat,
} from "../types";
import { formatMoney } from "../utils/pricing";
import { PromoCode } from "./PromoCode";

type OrderSummaryProps = {
  movie: Movie;
  seats: Seat[];
  subtotal: number;
  total: number;
  promo: PromoState;
  bookingStatus: BookingStatus;
  onPromoChange: (code: string) => void;
  onApplyPromo: () => void;
  onRemovePromo: () => void;
  onBook: () => void;
};

export const OrderSummary = ({
  movie,
  seats,
  subtotal,
  total,
  promo,
  bookingStatus,
  onPromoChange,
  onApplyPromo,
  onRemovePromo,
  onBook,
}: OrderSummaryProps) => (
  <aside className="summary-card" aria-labelledby="summary-heading">
    <div className="summary-top">
      <span className="eyebrow">Your booking</span>
      <h2 id="summary-heading">Order summary</h2>
    </div>

    <div className="ticket-preview">
      <div className={`ticket-art ${movie.posterClass}`}>
        <span>{movie.rating}</span>
      </div>
      <div>
        <strong>{movie.title}</strong>
        <span>{movie.tagline}</span>
        <span className="ticket-time">
          Tonight, {movie.showtime} · {movie.duration}
        </span>
      </div>
    </div>

    <div className="summary-seats">
      <div className="summary-row-label">
        <span>Seats</span>
        <span>{seats.length || "None selected"}</span>
      </div>
      <div className="seat-chips">
        {seats.length ? (
          seats.map((seat) => (
            <span className="seat-chip" key={seat.id}>
              {seat.id}
            </span>
          ))
        ) : (
          <p>Select a seat on the map to continue.</p>
        )}
      </div>
    </div>

    <PromoCode
      promo={promo}
      onChange={onPromoChange}
      onApply={onApplyPromo}
      onRemove={onRemovePromo}
    />

    <div className="totals">
      <div>
        <span>Subtotal</span>
        <span>{formatMoney(subtotal)}</span>
      </div>
      {promo.applied && (
        <div className="discount-line">
          <span>HAMSTER20</span>
          <span>−{formatMoney(promo.discountAmount)}</span>
        </div>
      )}
      <div className="total-line">
        <span>Total</span>
        <strong>{formatMoney(total)}</strong>
      </div>
    </div>

    <button
      className="book-button"
      type="button"
      disabled={seats.length === 0}
      aria-busy={bookingStatus === "submitting"}
      onClick={onBook}
    >
      <span>
        {bookingStatus === "submitting"
          ? "Securing your seats…"
          : "Book seats"}
      </span>
      <span aria-hidden="true">→</span>
    </button>
    <p className="secure-note">
      <span aria-hidden="true">✓</span> Instant confirmation · No booking fees
    </p>
  </aside>
);
