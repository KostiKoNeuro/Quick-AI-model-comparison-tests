import { BookingHistory } from "./components/BookingHistory";
import { Header } from "./components/Header";
import { MovieSelector } from "./components/MovieSelector";
import { OrderSummary } from "./components/OrderSummary";
import { SeatMap } from "./components/SeatMap";
import { SuccessToast } from "./components/SuccessToast";
import { useSeatRush } from "./hooks/useSeatRush";

export const App = () => {
  const seatRush = useSeatRush();

  return (
    <div className="app-shell">
      <Header />
      <main>
        <MovieSelector
          selectedMovieId={seatRush.movie.id}
          onSelect={seatRush.selectMovie}
        />
        <div className="booking-layout">
          <SeatMap
            movie={seatRush.movie}
            seats={seatRush.seats}
            selectedIds={seatRush.highlightedSeatIds}
            onToggle={seatRush.toggleSeat}
          />
          <OrderSummary
            movie={seatRush.movie}
            seats={seatRush.orderSeats}
            subtotal={seatRush.subtotal}
            total={seatRush.total}
            promo={seatRush.promo}
            bookingStatus={seatRush.bookingStatus}
            onPromoChange={seatRush.updatePromoCode}
            onApplyPromo={seatRush.applyPromo}
            onRemovePromo={seatRush.removePromo}
            onBook={seatRush.bookSeats}
          />
        </div>
        <BookingHistory bookings={seatRush.bookings} />
      </main>
      <footer>
        <span>© 2026 SeatRush</span>
        <span>Grand Hall · Open daily 10:00–00:30</span>
      </footer>
      <SuccessToast booking={seatRush.successBooking} />
    </div>
  );
};
