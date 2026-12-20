# Validation: App shell and Home

Date: 2026-12-20

## Automated check
- Run `npx tsc --noEmit` and confirm it completes without TypeScript errors.

## Manual checks
1. Start the app with `npx expo start`.
2. Confirm the initial screen is the Silk Road Kitchen Home screen, not Expo starter content.
3. Confirm the restaurant name, temporary photo placeholder, and exact text `Open daily 11:00-23:00` are visible.
4. Confirm Home has buttons labeled `Book a table` and `View menu`.
5. Inspect the button styles and confirm both have `minHeight: 56` or greater and `fontSize: 18`.
6. Tap `View menu`; confirm the Menu route opens.
7. Return to Home and tap `Book a table`; confirm the placeholder Book a table screen opens.
8. Tap each tab and confirm Home, Menu, and My Bookings each open their own screen.
9. Confirm tab navigation remains visible while switching between Home, Menu, and My Bookings.
10. Check the layout and navigation on Android, iPhone, and web.

## Acceptance
Phase 1 is ready for completion when all requirements pass, the automated check succeeds, and the visible Home and tabs follow the wireframe. `View menu` must open Menu and `Book a table` must open its placeholder screen.
