import type { Booking } from "../types";
import { formatMoney } from "../utils/pricing";

type BookingHistoryProps = {
  bookings: Booking[];
};

const formatDate = (timestamp: string) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));

export const BookingHistory = ({ bookings }: BookingHistoryProps) => (
  <section className="history-section" aria-labelledby="history-heading">
    <div className="section-heading history-heading">
      <div>
        <span className="eyebrow">Your cinema diary</span>
        <h2 id="history-heading">Recent bookings</h2>
      </div>
      <span>{bookings.length} reservations</span>
    </div>
    <div className="history-list">
      {bookings.map((booking) => (
        <article className="history-card" key={booking.id}>
          <div className="history-icon" aria-hidden="true">
            ✓
          </div>
          <div className="history-main">
            <strong>{booking.movieTitle}</strong>
            <span>
              {booking.seats.join(", ")} · {formatDate(booking.timestamp)}
            </span>
          </div>
          <div className="history-price">
            <strong>{formatMoney(booking.total)}</strong>
            <span>{booking.id}</span>
          </div>
        </article>
      ))}
    </div>
  </section>
);
