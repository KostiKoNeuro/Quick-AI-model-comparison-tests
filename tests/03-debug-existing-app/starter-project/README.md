# SeatRush

SeatRush is a compact cinema seat-booking application built as a realistic
debugging benchmark. It combines a premium dark cinema interface with
interactive seat selection, pricing, promo codes, simulated booking, and local
booking history.

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Features

- Three fictional movies with individual showtimes and visual treatments
- Six-row cinema hall with standard, premium, and occupied seats
- Live order summary with seat pricing
- `HAMSTER20` promo code for a 20% discount
- Simulated asynchronous booking confirmation
- Recently booked seats become unavailable
- Booking history and session state persisted in `localStorage`
- Responsive desktop and mobile layouts

## Project structure

```text
src/
  components/    UI components for movies, seats, checkout, and history
  data/          Movie and cinema fixture data
  hooks/         SeatRush application state and actions
  utils/         Seat generation, pricing, and browser persistence
  App.tsx        Page composition
  styles.css     Responsive visual system
  types.ts       Shared domain types
```

The project intentionally has no backend, authentication, external API, or
database.
