import type { Seat as SeatType } from "../types";

type SeatProps = {
  seat: SeatType;
  selected: boolean;
  onToggle: (seatId: string) => void;
};

export const Seat = ({ seat, selected, onToggle }: SeatProps) => (
  <button
    className={[
      "seat",
      `seat-${seat.tier}`,
      selected ? "seat-selected" : "",
      seat.occupied ? "seat-occupied" : "",
    ]
      .filter(Boolean)
      .join(" ")}
    type="button"
    disabled={seat.occupied}
    aria-label={`${seat.id}, ${seat.tier}, ${
      seat.occupied ? "occupied" : selected ? "selected" : "available"
    }`}
    aria-pressed={selected}
    onClick={() => onToggle(seat.id)}
  >
    <span>{seat.number}</span>
  </button>
);
