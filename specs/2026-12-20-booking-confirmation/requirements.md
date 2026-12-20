# Requirements: Booking confirmation

Date: 2026-12-20

## Scope and context
This feature completes the guest's booking flow after Pre-order. It creates a confirmed booking when the guest confirms, saves the booking and optional pre-order locally, presents the confirmation details, and supports reviewing and cancelling bookings in My Bookings. The user-approved scope includes the roadmap's My Bookings and cancellation work alongside Phase 5.

## Functional requirements
1. Define `Customer`, `MenuItem`, `Table`, `Booking`, `PreOrder`, `OrderItem`, and `BookingStatus` types consistent with `specs/tech-stack.md` and `docs/uml/class-diagram.jpg`.
2. `BookingStatus` has exactly `requested`, `confirmed`, and `cancelled` values.
3. A customer can have multiple bookings; each booking has one customer. A booking has zero or one pre-order, a pre-order has one or more order items, and each order item refers to one menu item with a positive quantity.
4. On guest confirmation, create a booking with `confirmed` status and a unique confirmation number. Use a simple locally generated numeric confirmation number in the style of the wireframe; uniqueness must be checked against saved bookings.
5. Save the booking, customer details, confirmation number, status, and optional pre-order with its items and quantities using AsyncStorage. Use whole UZS prices and retain the existing menu item details needed to render saved orders.
6. Persist saved bookings across app restarts. If storage is empty, My Bookings shows an appropriate empty state. Storage failures must be communicated clearly and must not show a success confirmation for a booking that was not saved.
7. The confirmation screen shows the confirmation number, date, time, guest count, confirmed status, and the optional pre-order items and total. Follow the confirmation wireframe but do not display a table number, since the MVP does not assign one.
8. Provide a route from booking confirmation to My Bookings.
9. My Bookings shows each saved booking's date, time, guest count, status, confirmation number, and pre-ordered dishes and quantities when present.
10. Show the `requested`, `confirmed`, and `cancelled` statuses clearly. Guest-created bookings begin as `confirmed`.
11. Allow the guest to cancel a booking from My Bookings. Cancellation updates the status to `cancelled` and persists it; it does not delete the booking. A cancelled booking remains visible with its details and status and cannot be cancelled again.

## Decisions and constraints
- Follow existing Expo Router, TypeScript, React Native, and `StyleSheet` patterns.
- Use AsyncStorage, which is listed in `specs/tech-stack.md`; add no other libraries.
- Use one optional pre-order per booking. Store enough of each order item and menu item to display the saved pre-order after restart.
- Bookings persist locally across restarts and remain available offline on the device.
- Confirmation numbers use a simple numeric local format like the wireframe and are unique among saved records.
- Cancellation is a status update to `cancelled`, never record deletion.
- Do not add a server, accounts, payments, synchronization, staff interface, table picker, table assignment, or live availability claim.
- The sequence diagram's availability service and kitchen handoff are not implemented; they conflict with the MVP mission and available stack.

## Design references
- `docs/wireframes/wireframes-and-user-flow.jpg`: Confirmation number and booking summary, persistent navigation, My Bookings summaries, and cancellation action.
- `docs/uml/class-diagram.jpg`: Model associations and status values. The MVP does not assign a Table to a booking.
- `docs/uml/sequence-diagram.jpg`: Guest confirmation produces a confirmation number. Server-side availability and kitchen messages are excluded.
- `specs/mission.md`, `specs/tech-stack.md`, and `specs/roadmap.md`.
