# Plan: Pre-order

Date: 2026-12-20

## Goal
Let a guest build a pre-order for the current booking, review dish quantities and whole-UZS costs, and carry the booking and pre-order details to Booking Confirmation.

## Numbered task groups

1. **Connect booking and selected dishes**
   - Use the valid booking details carried from Book a Table and the selected dish state established in Phase 2.
   - Show the guest's current order on a Pre-order screen, including each dish and its quantity.
   - Provide an `Add dishes` action that returns to Menu and Dish Details. Adding another dish must return to the same pre-order and retain the booking and existing selections.

2. **Edit quantities and calculate costs**
   - Let the guest set a positive whole-number quantity for each ordered dish.
   - Calculate each item subtotal as quantity multiplied by the dish's whole-number UZS price.
   - Calculate the pre-order total as the sum of item subtotals and display amounts with the `UZS` label.

3. **Enforce timing and calculate kitchen start time**
   - Compare the current time with the booking date and time; prevent pre-order submission when the booking is less than two hours away.
   - Explain clearly when the two-hour cutoff has passed.
   - Calculate kitchen start time as booking date/time minus the longest preparation time among chosen dishes and show it on the Pre-order screen.

4. **Continue to Booking Confirmation**
   - Allow the guest to continue with the booking and pre-order details when the cutoff permits it.
   - Carry date, time, guest count, customer details, ordered dishes, quantities, subtotals, total, and kitchen start time to the Booking Confirmation route/state for the next phase.

5. **Check the guest flow**
   - Check order display, add-dishes navigation, quantity updates, UZS calculations, cutoff messaging, kitchen start time, and carried booking details.
   - Check the layout and navigation on Android, iPhone, and web.
   - Run `npx tsc --noEmit`.

## Out of scope
- Saving bookings or pre-orders, AsyncStorage integration, confirmation number generation, confirmation status, or a completed confirmation screen (Phase 5).
- My Bookings loading and cancellation (Phase 6).
- Table selection, local/mock availability checks, server communication, or claiming a table is available.
- Payment, staff tools, kitchen handoff, or new libraries.

## Design references
- `docs/wireframes/wireframes-and-user-flow.jpg`: Pre-order screen shows dishes with quantities and prices, a UZS total, `Add dishes`, and `Confirm booking`; the flow returns to Menu to add dishes.
- `docs/uml/class-diagram.jpg`: PreOrder contains OrderItems; each item has a quantity and references a MenuItem; subtotal is quantity times price, total sums subtotals, and start time uses the longest preparation time.
- `docs/uml/sequence-diagram.jpg`: The guest can add multiple dishes before continuing. Its server/table lookup and kitchen handoff are excluded by the MVP mission and tech stack.
- `specs/mission.md`, `specs/tech-stack.md`, and Phase 4 in `specs/roadmap.md`.
