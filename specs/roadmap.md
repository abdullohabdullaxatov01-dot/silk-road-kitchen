# Roadmap

Build one phase at a time on its own git branch. Each phase is a small, reviewable part of the guest flow and should follow the UML and wireframes in `docs/`. Do not begin implementation for a feature until that feature has `plan.md`, `requirements.md`, and `validation.md` in its dated `specs/YYYY-MM-DD-feature-name/` folder and those files are approved.

## Phase 1 — App shell and Home
- [x] Remove the Expo template example screen.
- [x] Set up persistent Home, Menu, and My Bookings tabs with working destinations; Menu and My Bookings may be placeholders until their feature phases.
- [x] Build the Home screen with restaurant name, a temporary photo placeholder, and opening-hours text `Open daily 11:00-23:00`.
- [x] Add large `Book a table` and `View menu` buttons, each at least 56 px high with 18 pt text.
- [x] Make `View menu` open Menu and `Book a table` open a placeholder Book a table screen; implement the booking form in Phase 3.

## Phase 2 — Menu and dish details
- [x] Add mock menu items with names, categories, UZS prices, descriptions, local placeholder visuals, and preparation minutes.
- [x] Show menu categories and dish rows/cards with placeholder visuals, names, and UZS prices.
- [x] Build Dish Details with placeholder visual, description, price, and preparation time.
- [x] Add a Book a Table action from Dish Details to continue the specified flow: Home → Menu → Dish Details → Book a Table.
- [x] Keep the selected dish available to the later pre-order flow.

## Phase 3 — Booking details
- [x] Build Book a Table with date, time, guest count, customer name, and phone fields.
- [x] Validate required fields, guest count, and date/time input.
- [x] Do not show a table picker or claim availability; there is no server to check or assign tables.
- [x] Carry valid booking details into Pre-order.

## Phase 4 — Pre-order
- [x] Let guests add menu items and set quantities, including adding more dishes by returning to Menu and Dish Details.
- [x] Show each ordered dish, quantity, item subtotal, and total in UZS.
- [x] Require the pre-order to be placed at least two hours before the booking time and explain when the cutoff has passed.
- [x] Calculate kitchen start time as booking time minus the longest preparation time among the selected dishes.
- [x] Carry booking and pre-order details to Booking Confirmation.

## Phase 5 — Booking confirmation and local persistence
- [x] Define the Customer, MenuItem, Table, Booking, PreOrder, OrderItem, and BookingStatus types to match `specs/tech-stack.md` and the class diagram.
- [x] Save the booking, customer details, confirmation number, status, and optional pre-order locally with AsyncStorage.
- [x] On guest confirmation, create the booking with `confirmed` status and a confirmation number.
- [x] Show the confirmation number, date, time, guest count, status, and pre-order total/items as in the wireframe.
- [x] Provide a route from confirmation to My Bookings.

## Phase 6 — My Bookings and cancellation
- [x] Load and display locally saved bookings in My Bookings.
- [x] Show date, time, guest count, status, confirmation number, and pre-order dishes and quantities when present.
- [x] Allow a guest to cancel a booking and persist its `cancelled` status.
- [x] Display the `requested`, `confirmed`, and `cancelled` statuses clearly.

## Phase 7 — Final checks and handoff
- [ ] Check the full flow: Home → Menu → Dish Details → Book a Table → Pre-order → Booking Confirmation → My Bookings.
- [ ] Check invalid booking details and the two-hour pre-order cutoff.
- [ ] Check local persistence, confirmation details, and cancellation.
- [ ] Check navigation and layout on Android, iPhone, and web.
- [ ] Run `npx tsc --noEmit`.
- [ ] Prepare the GitHub repository.

## Later (not planned for MVP)
- Online payment.
- Customer reviews or ratings.
- Loyalty points.
- Online delivery.
- Server-backed availability checks and table assignment.
- Staff tools and shared booking/pre-order synchronization.
