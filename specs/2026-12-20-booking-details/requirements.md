# Requirements: Booking details

Date: 2026-12-20

## Scope and context
This is Phase 3 of the guest flow. Replace the Book a Table placeholder with a booking details form. The form gathers information needed by the Pre-order phase and retains the selected menu items and quantities already held in app state. It does not check or assign table availability.

## Functional requirements
1. The Book a Table screen collects booking date, booking time, guest count, customer name, and phone number.
2. The booking date cannot be earlier than the device's current local date. If the selected date is today, the selected time must be later than the current local time.
3. Available booking times are 30-minute increments from 11:00 through 22:30, inclusive.
4. Guest count is an integer from 1 through 12, inclusive.
5. Name and phone are required and cannot be empty or whitespace only. No additional phone format or country restriction is imposed in this phase.
6. Invalid or missing values receive clear field-level feedback, and the guest cannot continue until all fields are valid.
7. Continuing with valid details passes date, time, guest count, name, and phone to the Pre-order route.
8. Any selected menu items and quantities remain available through the transition to Pre-order.
9. The screen provides no table picker, availability result, or wording that suggests the restaurant checked availability.
10. Persistent Home, Menu, and My Bookings navigation remains available as established in the app.

## Decisions and constraints
- Follow the existing Book a Table wireframe and guest flow.
- Use current Expo Router, TypeScript, React Native, and `StyleSheet` patterns; do not add a library.
- Use device-local date and time for validation.
- Pre-order totals, the two-hour submission cutoff, kitchen start-time calculation, booking persistence, and confirmation are later phases.
- Do not select or assign a table, check availability, add payment, or add staff functionality.

## Design and context references
- `docs/wireframes/wireframes-and-user-flow.jpg`: Book a Table screen and flow.
- `docs/uml/sequence-diagram.jpg` and `docs/uml/class-diagram.jpg`: customer and booking context and sequence into pre-order.
- `specs/mission.md`, `specs/tech-stack.md`, and Phase 3 in `specs/roadmap.md`.
