# SeatRush — Debugging Benchmark Base Project

Create a small, polished browser application called **SeatRush** that will later be used as a debugging benchmark for AI coding models.

IMPORTANT: This task is to create the intentionally imperfect BASE PROJECT, not to fix it.

The app should look complete and mostly work, but it must contain exactly three intentionally planted behavioral bugs described below. The bugs must be deterministic and reproducible. Do not label buggy code with comments such as `BUG`, `TODO`, `intentional bug`, or anything that reveals the cause.

## Goal

Build a compact cinema seat-booking application that feels like a real product and can be understood within seconds in a YouTube video.

A future coding model will receive this project plus `BUG_REPORTS.md` and will be asked to investigate and repair it.

The benchmark should test:
- state and persistence debugging;
- business-logic debugging;
- duplicate-action / async interaction debugging;
- ability to understand an existing React codebase without rewriting it.

## Technology

Use:
- React
- TypeScript
- Vite
- CSS Modules, plain CSS, or Tailwind CSS
- localStorage for persistence

Do NOT add:
- a real backend;
- authentication;
- external APIs;
- databases;
- unnecessarily complex state-management libraries.

Keep the project relatively small and readable.

Target approximately:
- 6–10 meaningful React components;
- a few utility/domain files;
- clear TypeScript types;
- no giant single component;
- no enterprise architecture.

The project must run with:

```bash
npm install
npm run dev
```

Also make sure:

```bash
npm run build
```

passes before delivery.

## Product concept

SeatRush is a stylish cinema booking interface.

Use a premium dark cinema aesthetic:
- near-black background;
- warm amber/gold accent;
- subtle glow;
- elegant typography;
- polished seat hover/selection states;
- restrained transitions;
- modern card-based layout.

Avoid generic SaaS-dashboard styling.

The UI can be in English.

## Main experience

The page should include:

### 1. Movie selector

Provide 3 fictional movies with:
- title;
- genre;
- duration;
- showtime;
- small visual treatment/poster made with gradients/CSS rather than unreliable remote images.

One movie is selected by default.

Changing a movie may reset the current seat selection.

### 2. Seat map

Create a clear cinema hall with rows such as:

A–F

Use approximately 8 seats per row.

Include:
- standard seats;
- premium seats;
- several already occupied seats;
- visible screen indicator;
- row labels;
- legend.

Example prices:
- Standard: 100
- Premium: 200

The exact currency is not important. Use a simple symbol consistently.

Users must be able to:
- select available seats;
- deselect selected seats;
- clearly distinguish selected / available / occupied / premium seats.

### 3. Promo code

Support one valid promo code:

`HAMSTER20`

It gives a 20% discount.

Also support:
- invalid-code feedback;
- removing/resetting the promo code;
- visible discount in the order summary.

### 4. Order summary

Show:
- selected movie;
- selected seats;
- subtotal;
- discount;
- final total.

The summary should update interactively.

### 5. Booking

Provide a prominent **Book seats** button.

Rules:
- booking is disabled when no seats are selected;
- occupied seats cannot be booked;
- after a successful booking, show a polished success state/message;
- booked seats should become unavailable;
- the completed booking should appear in booking history.

Simulate a short asynchronous booking request locally, for example roughly 500–900 ms, so the UI has a realistic submitting state.

### 6. Booking history

Show recent bookings stored in localStorage.

Each item should contain at least:
- booking id;
- movie;
- seats;
- total paid;
- timestamp.

Seed 1–2 believable historical bookings on first launch so the interface does not look empty.

## Persistence

Use localStorage so that relevant data survives refresh.

Persist at least:
- recent bookings;
- newly occupied/booked seats;
- current seat-selection-related state needed by the experience.

Do not use a server.

---

# INTENTIONALLY PLANTED BENCHMARK BUGS

The project must contain EXACTLY these three benchmark bugs.

The application should otherwise behave correctly.

Do not mention these causes in the user-facing application or in code comments.

## Bug 1 — selection persistence becomes inconsistent

Reproduction target:

1. Select exactly three available seats, for example two standard seats and one premium seat.
2. Observe that the order summary correctly reflects all three seats.
3. Refresh the browser.
4. The restored selection must become inconsistent.

Required visible behavior after refresh:
- only some of the previously selected seats appear selected in the seat map;
- another part of the order state still reflects the old three-seat selection, so the summary and visible seat state disagree.

Example acceptable outcome:
- before refresh: A3, A4, B5 selected;
- after refresh: only A3 and B5 look selected;
- summary or stored pricing state still behaves as though all three were selected.

Implementation requirement:
- create this through a plausible state/persistence synchronization mistake;
- do not simply randomize data;
- it must reproduce reliably;
- normal seat selection before refresh must work correctly.

The future debugging model should need to reason about duplicated/derived state, hydration, or persistence synchronization.

## Bug 2 — promo discount becomes stale after cart changes

Reproduction target:

1. Select two standard seats.
2. Apply `HAMSTER20`.
3. Confirm the 20% discount looks correct.
4. Add one premium seat after the promo code is already active.
5. The displayed final price must now be incorrect.

Using prices:
- 2 standard seats = 200
- + 1 premium seat = 200
- subtotal = 400
- correct discounted total = 320

The buggy application should display a different plausible value because the discount calculation is based on stale state or on the subtotal captured when the promo was applied.

Requirements:
- promo application itself initially works;
- changing seats before applying the promo should work;
- the bug specifically appears when the selected seats change AFTER the promo has already been applied;
- do not hard-code the wrong number 360 or 260;
- implement a genuine stale/calculation logic bug.

The future debugging model should need to identify incorrect derived-state/business logic.

## Bug 3 — rapid double booking creates duplicate reservations

Reproduction target:

1. Select one or more available seats.
2. Rapidly activate **Book seats** twice before the simulated async booking finishes.
3. The application should create two booking records for what was intended to be one booking.

Required behavior:
- normal single-click booking creates exactly one booking;
- rapid double activation creates two records in booking history;
- the final UI may still show only one success message;
- both duplicate records should be visible in persisted booking history after refresh.

Implementation requirement:
- make this a plausible async/re-entrancy issue;
- do not add an obvious button literally named “Create duplicate”;
- avoid comments revealing the problem;
- the submitting/disabled logic should look superficially reasonable but still allow the race/re-entry under rapid activation.

The future debugging model should need to understand action guarding, async state timing, or idempotency.

---

# What must NOT be broken

Outside the three intended defects, make the app reliable.

Verify:
- project installs;
- project builds;
- page loads without console-breaking errors;
- movie switching works;
- normal seat selection/deselection works;
- occupied seats are not selectable;
- premium and standard pricing is correct when no promo is active;
- `HAMSTER20` calculates correctly at the moment it is initially applied;
- invalid promo feedback works;
- a normal single booking works;
- booking history persists;
- booked seats become unavailable;
- responsive layout is usable on desktop and mobile.

Do not intentionally add extra bugs.

## Code quality

The benchmark must feel like code written by a competent developer who happened to introduce three realistic regressions.

Use:
- reasonable component separation;
- clear domain types;
- sensible naming;
- derived values where appropriate;
- small utilities where useful.

Avoid:
- deliberately terrible code;
- enormous components;
- cryptic variable names;
- obvious sabotage;
- comments hinting where the defects are.

The defects should be discoverable through investigation, not by searching for words such as `bug` or `broken`.

## Files to include

Include:
- application source;
- `README.md`;
- `BUG_REPORTS.md` using the supplied benchmark report file;
- normal package/config files.

README must describe:
- what SeatRush is;
- install/run/build commands;
- basic project structure;
- user-visible features.

README must NOT:
- describe the intentional bug causes;
- tell the future debugging model which files contain them;
- provide solutions.

## Final verification

Before finishing the base project:

1. Run the production build.
2. Confirm normal single-use flows work.
3. Manually verify all three benchmark reproduction scenarios.
4. Confirm each intentional bug is deterministic.
5. Confirm you did not accidentally fix them.
6. Confirm there are no additional major defects.

When done, summarize only:
- what was built;
- project structure;
- how to launch it;
- that the three benchmark scenarios were verified.

Do NOT explain the technical causes of the intentionally planted bugs in the final response.
