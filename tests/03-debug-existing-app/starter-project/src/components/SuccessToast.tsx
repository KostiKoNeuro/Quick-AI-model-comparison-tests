import type { Booking } from "../types";

type SuccessToastProps = {
  booking: Booking | null;
};

export const SuccessToast = ({ booking }: SuccessToastProps) => {
  if (!booking) return null;

  return (
    <div className="success-toast" role="status">
      <span className="success-icon">✓</span>
      <div>
        <strong>Seats secured</strong>
        <span>
          {booking.movieTitle} · {booking.seats.join(", ")}
        </span>
      </div>
    </div>
  );
};
