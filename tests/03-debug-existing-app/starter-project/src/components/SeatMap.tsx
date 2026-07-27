import type { Movie, Seat as SeatType } from "../types";
import { Seat } from "./Seat";

type SeatMapProps = {
  movie: Movie;
  seats: SeatType[];
  selectedIds: string[];
  onToggle: (seatId: string) => void;
};

const rows = ["A", "B", "C", "D", "E", "F"];

export const SeatMap = ({
  movie,
  seats,
  selectedIds,
  onToggle,
}: SeatMapProps) => (
  <section className="seat-panel" aria-labelledby="seats-heading">
    <div className="panel-heading">
      <div>
        <span className="eyebrow">Choose your seats</span>
        <h2 id="seats-heading">{movie.title}</h2>
        <p className="panel-subtitle">Screen 01 · Dolby Atmos</p>
      </div>
      <div className="feature-tag">
        <span aria-hidden="true">●</span> Live availability
      </div>
    </div>

    <div className="screen-wrap" aria-hidden="true">
      <div className="screen-glow" />
      <span>Screen this way</span>
    </div>

    <div className="seat-map" role="group" aria-label="Cinema seats">
      {rows.map((row) => (
        <div className="seat-row" key={row}>
          <span className="row-label">{row}</span>
          <div className="seat-row-items">
            {seats
              .filter((seat) => seat.row === row)
              .map((seat) => (
                <Seat
                  key={seat.id}
                  seat={seat}
                  selected={selectedIds.includes(seat.id)}
                  onToggle={onToggle}
                />
              ))}
          </div>
          <span className="row-label">{row}</span>
        </div>
      ))}
    </div>

    <div className="seat-legend">
      <span>
        <i className="legend-seat legend-available" /> Available
      </span>
      <span>
        <i className="legend-seat legend-premium" /> Premium
      </span>
      <span>
        <i className="legend-seat legend-selected" /> Selected
      </span>
      <span>
        <i className="legend-seat legend-occupied" /> Occupied
      </span>
    </div>
  </section>
);
