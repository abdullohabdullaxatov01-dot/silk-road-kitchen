# Plan: App shell and Home

Date: 2026-12-20

## Goal
Replace the Expo starter screen with a restaurant Home screen and establish persistent navigation for Home, Menu, and My Bookings. Home has two large actions: View menu opens Menu, while Book a table opens a placeholder screen until the booking form is implemented. The main guest flow remains Home → Menu → Dish Details → Book a Table.

## Scope
- Remove the visible Expo example content from the Home route.
- Build the Home screen content shown in the wireframe: restaurant name, temporary restaurant photo placeholder, exact opening-hours text `Open daily 11:00-23:00`, and two large actions.
- Make both Home actions at least 56 px high with 18 pt text. `View menu` opens Menu; `Book a table` opens a placeholder Book a table screen.
- Configure three persistent tabs: Home, Menu, and My Bookings.
- Give Menu and My Bookings working route destinations; they may display simple placeholders until their roadmap phases.
- Add a placeholder Book a table route that can be opened from Home; do not implement the booking form yet.
- Keep the existing Expo Router setup and installed libraries unless a documented issue requires a spec change.

## Out of scope
- Menu data, menu categories, dish details, and dish selection (Phase 2).
- Booking form, booking state, and booking persistence (Phase 3 onward).
- Pre-order, confirmation, and cancellation behavior (later phases).
- Table selection or availability claims.

## Expected files
- Modify `src/app/(tabs)/index.tsx` for the Home screen.
- Update `src/app/_layout.tsx` to place the tab group and Book a table placeholder in the root stack.
- Modify `src/components/app-tabs.tsx` and `src/components/app-tabs.web.tsx` for the three tabs.
- Keep Home, Menu, and My Bookings in `src/app/(tabs)/` and add its tab layout.
- Add `src/app/book-a-table.tsx` as the placeholder route outside the tab navigator.
- Add `src/app/book-a-table.tsx` as the Book a table placeholder route.
- Keep a temporary restaurant photo placeholder on Home until a restaurant photo is provided.
- Modify shared layout or styling files only if needed for this screen and navigation.

## Implementation notes
- Use React Native components and `StyleSheet`, matching the current TypeScript/Expo Router project.
- Keep tab labels exactly `Home`, `Menu`, and `My Bookings`.
- Ensure `View menu` navigates to Menu and `Book a table` opens the placeholder route.
- Do not add dependencies.
