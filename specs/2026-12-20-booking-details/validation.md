# Validation: Booking details

Date: 2026-12-20

## Automated check
- Run `npx tsc --noEmit` and confirm it completes without TypeScript errors.

## Manual checks
1. Start the app with `npx expo start` and open Book a Table from Home.
2. Confirm date, time, guest count, name, and phone controls are present.
3. Try empty name and phone values and confirm clear errors prevent continuing.
4. Try a past date and, for today, a past or current time; confirm both are rejected.
5. Confirm the time choices use 30-minute increments from 11:00 through 22:30.
6. Confirm guest counts below 1 and above 12 are rejected and counts from 1 through 12 are accepted.
7. Enter valid details and continue; confirm the details are available on the Pre-order route.
8. Start from Dish Details with a selected dish and quantity; confirm the selection and quantity remain available after continuing.
9. Confirm the screen has no table picker and makes no claim that availability was checked.
10. Confirm Home, Menu, and My Bookings navigation remains available and check layout on Android, iPhone, and web.

## Acceptance
Phase 3 is ready for completion when the automated check succeeds and all applicable manual checks pass. A guest can enter valid booking details, receives useful errors for invalid input, and continues to Pre-order with the booking details and selected dishes intact, without any table availability claim.
