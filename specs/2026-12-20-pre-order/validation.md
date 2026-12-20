# Validation: Pre-order

Date: 2026-12-20

## Automated check
- Run `npx tsc --noEmit` and confirm it completes without TypeScript errors.

## Manual checks
1. Start the app with `npx expo start` and complete a valid booking through Book a Table.
2. Open Pre-order and confirm the previously selected dish and quantity appear with its whole UZS price.
3. Tap `Add dishes`, browse Menu, open another Dish Details screen, add a dish, and confirm returning to Pre-order retains the booking and all earlier items.
4. Change quantities and confirm every quantity is a positive whole number and each subtotal equals quantity × unit price.
5. Confirm the total equals the sum of the displayed subtotals and all amounts are labeled `UZS`.
6. For a booking at least two hours away, confirm the pre-order can proceed.
7. For a booking less than two hours away, confirm proceeding is blocked and a clear cutoff message is shown.
8. Confirm kitchen start time equals the booking date/time minus the longest preparation time among the ordered dishes.
9. Proceed from an eligible pre-order and confirm booking details, ordered dishes, quantities, subtotals, total, and kitchen start time reach the Booking Confirmation route/state.
10. Confirm Phase 4 does not save bookings, create confirmation numbers, or claim table availability.
11. Check layout and navigation on Android, iPhone, and web.

## Acceptance
Phase 4 is ready for completion when the TypeScript check succeeds and all manual checks pass. Guests must be able to build and review an eligible pre-order, understand why a late pre-order is blocked, see correct UZS amounts and kitchen start time, and carry the complete booking and pre-order details forward to Phase 5.
