# Requirements: App shell and Home

Date: 2026-12-20

## Functional requirements
1. The app opens to a Home screen rather than the Expo starter example.
2. Home displays the Silk Road Kitchen restaurant name, a temporary restaurant photo placeholder, and the exact opening-hours text `Open daily 11:00-23:00`.
3. Home has two large buttons labeled `Book a table` and `View menu`.
4. Both buttons are at least 56 px high and use 18 pt text.
5. Selecting `View menu` opens the Menu tab/route.
6. Selecting `Book a table` opens a placeholder Book a table screen. The booking form is out of scope for this phase.
7. The app has persistent tabs labeled `Home`, `Menu`, and `My Bookings`.
8. Each tab opens its own route. Menu and My Bookings can be placeholders in this phase.
9. Tab navigation is available on supported Android and iPhone builds and on web.

## Constraints
- Follow the app shell conventions already used by Expo Router in this repository.
- Use the existing dependencies and TypeScript.
- Do not implement menu browsing, the booking form, booking state, pre-order, booking storage, or cancellation in this phase.
- Do not offer table selection or state that a table is available.

## Design reference
Follow the Home screen and persistent bottom navigation in `docs/wireframes/wireframes-and-user-flow.jpg`. `View menu` continues the main guest flow to Menu. The separate `Book a table` button opens only a placeholder screen in this phase.
