# Requirements: Pre-order

Date: 2026-12-20

## Scope and context
This is Phase 4 of the guest flow. It follows the booking details and dish-selection work: Home -> Menu -> Dish Details -> Book a Table -> Pre-order -> Booking Confirmation. The guest can review and adjust the dishes for the current booking, see the UZS costs and kitchen start time, and continue with the details needed by Phase 5.

## Functional requirements
1. The Pre-order screen receives the current booking date, time, guest count, customer name and phone, along with any dish selection already made in Dish Details.
2. The screen shows every ordered dish and its positive whole-number quantity.
3. The guest can return to Menu and Dish Details using `Add dishes`, add more dishes, and return to the same Pre-order while retaining the booking details and existing items.
4. The guest can change each ordered dish's quantity to a positive whole number.
5. Each item subtotal is `quantity × menu item price`. The total is the sum of all item subtotals. Prices, subtotals, and total are whole UZS amounts displayed with the `UZS` label.
6. A pre-order can proceed only when the booking is at least two hours away. Check the booking date and time together when deciding whether the cutoff has passed.
7. When the booking is less than two hours away, prevent proceeding with the pre-order and show a clear explanation that the two-hour cutoff has passed.
8. Show the kitchen start time, calculated as the booking date/time minus the greatest `prepMinutes` value among the chosen dishes.
9. When the cutoff permits proceeding, carry the booking details, dishes, quantities, subtotals, total, and kitchen start time to the Booking Confirmation route/state for Phase 5.

## Decisions and constraints
- Use current app patterns, Expo Router, TypeScript, React Native components, and `StyleSheet`; do not add libraries.
- Keep menu items as the existing mock TypeScript data and use their prices and preparation times.
- Dish quantities are positive integers. Subtotals and total use whole UZS arithmetic.
- The cutoff is two hours before the booking date and time. When fewer than two hours remain, the guest cannot continue and sees an explanatory message.
- The pre-order is associated with the booking flow and cannot stand alone.
- This phase passes data forward in app state/navigation. Do not save bookings or pre-orders, generate confirmation numbers, or implement final confirmation behavior; those belong to Phase 5.
- Do not show a table picker, use mock data as live availability, or claim that a table has been checked or assigned.
- Do not implement a server or kitchen handoff; the sequence diagram's external service interactions are outside the MVP described by the mission and tech stack.

## Design references
- `docs/wireframes/wireframes-and-user-flow.jpg`: Pre-order list, item quantities/prices, total, `Add dishes`, and continuation to booking confirmation.
- `docs/uml/class-diagram.jpg`: PreOrder and OrderItem associations, subtotal/total definitions, and kitchen start-time calculation.
- `docs/uml/sequence-diagram.jpg`: Repeated dish addition in the guest flow. Server-side table lookup and kitchen messaging are not part of this MVP.
- `specs/mission.md`, `specs/tech-stack.md`, and Phase 4 in `specs/roadmap.md`.
