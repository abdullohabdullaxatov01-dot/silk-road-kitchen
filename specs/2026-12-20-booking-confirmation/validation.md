# Validation: Booking confirmation

Date: 2026-12-20

## Automated check
- Run `npx tsc --noEmit` and confirm it completes without TypeScript errors.

## Manual checks
1. Start the app with `npx expo start` and complete a valid booking, with and without a pre-order.
2. Confirm each guest submission creates a `confirmed` booking with a confirmation number and saves the booking before displaying success.
3. Confirm the confirmation screen shows its number, date, time, guest count, confirmed status, and pre-order items and total when present. Confirm it shows no table number or claim about table availability.
4. Follow the confirmation route to My Bookings and confirm the new booking appears with the expected details.
5. Close and restart the app; confirm saved booking and pre-order details remain in My Bookings.
6. Confirm My Bookings shows all three status values clearly when records with `requested`, `confirmed`, and `cancelled` statuses are available.
7. Cancel a confirmed booking. Confirm its status changes to `cancelled`, the change remains after restart, and its details remain visible. Confirm it cannot be cancelled a second time.
8. Confirm My Bookings presents a clear empty state when there are no saved bookings.
9. Confirm a booking with no pre-order saves and displays correctly.
10. Check layout and navigation on Android, iPhone, and web.

## Acceptance
The feature is ready for merge when `npx tsc --noEmit` succeeds and all manual checks pass. Guest confirmation must save a confirmed booking with a unique number; saved records must survive restart; confirmation and My Bookings must show the agreed details; and cancellation must persist as a status change without deleting the record.
