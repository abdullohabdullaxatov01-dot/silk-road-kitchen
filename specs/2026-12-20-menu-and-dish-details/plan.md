# Plan: Menu and dish details

Date: 2026-12-20

## Goal
Let guests browse the mock menu by category, view dish details, choose a quantity, and retain their selection for the later pre-order flow.

## Numbered task groups

1. **Add mock menu data**
   - Define a small TypeScript catalog for Starters, Mains, and Drinks.
   - Include each dish's name, category, whole UZS price, description, and preparation time, following `specs/tech-stack.md`.
   - Use local placeholder visuals for dishes; no dish photos are provided yet. Do not add a dependency.

2. **Build menu browsing**
   - Replace the Menu placeholder with category controls and dish rows/cards.
   - Show a local placeholder visual, dish name, and UZS price for each item.
   - Let guests switch categories and open a dish's details.

3. **Build Dish Details**
   - Show the dish visual, description, UZS price, and preparation time.
   - Provide a quantity picker and an `Add to pre-order` action, following the wireframe.
   - Retain the selected dish and quantity in app state so they remain available when the guest navigates through the subsequent booking flow. The full pre-order screen and persistent storage are later phases.
   - Provide a `Book a table` action that opens the existing booking placeholder, as required by the roadmap.

4. **Check the guest experience**
   - Check category browsing, dish detail content, quantity changes, and selection retention while navigating.
   - Check the layout and navigation on Android, iPhone, and web.
   - Run `npx tsc --noEmit`.

## Out of scope
- Booking form fields or booking validation (Phase 3).
- Full pre-order screen, order totals, two-hour cutoff, and kitchen start-time calculation (Phase 4).
- Booking persistence, confirmation, or cancellation (Phases 5–6).
- Real dish photography, online data, or new dependencies.

## Design references
- `docs/wireframes/wireframes-and-user-flow.jpg`: Menu categories and dish rows; Dish Details with photo area, price, cooking time, quantity, and `Add to pre-order`; persistent Home, Menu, and Bookings navigation.
- `docs/uml/class-diagram.jpg`: MenuItem fields include name, category, UZS price, and preparation minutes; menu items exist independently of orders.
- `specs/mission.md` and `specs/tech-stack.md`: guest flow, local mock data, TypeScript, Expo, and React Native StyleSheet.
