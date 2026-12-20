# Requirements: Menu and dish details

Date: 2026-12-20

## Scope and context
This is Phase 2 of the guest flow. It replaces the Menu placeholder and adds Dish Details, using mock TypeScript data and the supplied wireframe. The app remains offline and uses its current Expo/React Native stack.

## Functional requirements
1. The Menu screen presents the categories `Starters`, `Mains`, and `Drinks` and lets the guest browse each category.
2. Each menu item has a name, category, whole-number price in UZS, description, preparation time in minutes, and a local placeholder visual. The catalog is small and illustrative; no real dish photos are supplied.
3. Menu rows/cards show a dish visual, name, and price with the `UZS` label.
4. Selecting a menu item opens its Dish Details screen.
5. Dish Details shows the selected dish's visual, description, price in UZS, and preparation time.
6. Dish Details provides a quantity picker and an `Add to pre-order` button. The selected menu item and quantity are retained in app state for use by the later pre-order flow, including while the guest navigates through the booking flow.
7. Dish Details provides a `Book a table` action that opens the existing Book a Table placeholder. The booking form is not part of this phase.
8. Home, Menu, and My Bookings navigation remains available as established in Phase 1.

## Decisions and constraints
- Use a small mock catalog in TypeScript and local placeholder visuals; do not fetch images or add a library.
- Follow Expo Router conventions, TypeScript, React Native components, and `StyleSheet` from the existing project.
- Keep prices as whole UZS amounts and display them with the `UZS` label.
- Retain selection in app state only. AsyncStorage persistence and the full pre-order experience belong to later phases.
- Do not add table selection, availability claims, booking form behavior, payment, or staff features.

## Design references
- Menu and Dish Details screens: `docs/wireframes/wireframes-and-user-flow.jpg`.
- MenuItem fields and its independent existence: `docs/uml/class-diagram.jpg` and `specs/tech-stack.md`.
- Product scope and guest flow: `specs/mission.md` and Phase 2 in `specs/roadmap.md`.
