# Validation: Menu and dish details

Date: 2026-12-20

## Automated check
- Run `npx tsc --noEmit` and confirm it completes without TypeScript errors.

## Manual checks
1. Start the app with `npx expo start`.
2. Open the Menu tab and confirm the categories `Starters`, `Mains`, and `Drinks` can each be browsed.
3. Confirm menu cards show a local placeholder visual, dish name, and price labeled `UZS`.
4. Open a dish and confirm Dish Details shows its visual, description, UZS price, and preparation time.
5. Change the quantity and tap `Add to pre-order`.
6. Navigate away through the available booking flow and return; confirm the selected dish and chosen quantity remain available.
7. Tap `Book a table` from Dish Details and confirm the existing Book a Table placeholder opens.
8. Confirm Home, Menu, and My Bookings navigation remains available.
9. Check the layout and navigation on Android, iPhone, and web.

## Acceptance
Phase 2 is ready for completion when the automated check succeeds and all manual checks pass. Guests must be able to browse the three categories, open and inspect dish details, set a quantity, retain the selected dish and quantity for the later pre-order flow, and continue to the Book a Table route without any claim of table availability.
