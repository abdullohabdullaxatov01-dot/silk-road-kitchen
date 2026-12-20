# Plan: Booking confirmation

Date: 2026-12-20

## Goal
Confirm a guest's booking, save the booking and optional pre-order on the device, show the confirmation details, and let the guest review or cancel saved bookings.

## Numbered task groups

1. **Define the booking data model**
   - Define `Customer`, `MenuItem`, `Table`, `Booking`, `PreOrder`, `OrderItem`, and `BookingStatus` types to match `specs/tech-stack.md` and the class diagram.
   - Include stable local record IDs as needed and preserve the one-customer, optional-one-pre-order, and order-item-to-menu-item relationships.
   - Represent the statuses exactly as `requested`, `confirmed`, and `cancelled`.

2. **Persist bookings locally**
   - Use the AsyncStorage dependency already allowed by the tech stack and follow current app patterns.
   - Save booking date, time, guest count, customer details, confirmation number, status, and optional pre-order items and quantities.
   - Load persisted bookings after app restart; handle an empty store and malformed stored data safely in the UI.

3. **Confirm a booking and show confirmation**
   - On guest confirmation, create a booking with `confirmed` status and a unique confirmation number using a simple local format.
   - Save it before showing success so the confirmation represents a persisted booking.
   - Show the confirmation number, date, time, guest count, confirmed status, and any pre-order items and total, following the confirmation wireframe while omitting any unassigned table number.
   - Provide a clear route from confirmation to My Bookings.

4. **List and cancel bookings**
   - Load saved bookings in My Bookings and show date, time, guest count, status, confirmation number, and pre-ordered dishes and quantities when present.
   - Display `requested`, `confirmed`, and `cancelled` statuses clearly.
   - Let the guest cancel an eligible booking by updating its status to `cancelled` and persisting the change; do not delete the record.

5. **Check the persisted guest flow**
   - Check confirmation, restart persistence, booking details, status display, and cancellation.
   - Check the layout and navigation on Android, iPhone, and web.
   - Run `npx tsc --noEmit`.

## Out of scope
- Backend, account or login flows, online payments, cloud synchronization, or staff tools.
- Table selection, table assignment, availability checks, or showing an assigned table number.
- Adding libraries beyond those already listed in `specs/tech-stack.md`.

## Design references
- `docs/wireframes/wireframes-and-user-flow.jpg`: Booking confirmation details and My Bookings list with status and cancellation action; the drawn table number is excluded because no table is assigned in the MVP.
- `docs/uml/class-diagram.jpg`: Customer and Booking relationship, booking statuses, optional PreOrder, OrderItem quantities and MenuItem references, and the Table class without MVP table assignment.
- `docs/uml/sequence-diagram.jpg`: Guest confirmation and confirmation number flow; external availability lookup and kitchen handoff are excluded by the mission and tech stack.
- `specs/mission.md`, `specs/tech-stack.md`, and Phase 5 in `specs/roadmap.md`. This feature scope also includes My Bookings and cancellation as explicitly requested.
