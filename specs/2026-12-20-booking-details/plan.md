# Plan: Booking details

Date: 2026-12-20

## Goal
Collect valid booking details from a guest and carry them, with any selected dishes, into the later pre-order phase.

## Numbered task groups

1. **Build the booking form**
   - Replace the Book a Table placeholder with controls for date, time, guest count, customer name, and phone number.
   - Follow the Book a Table wireframe and existing React Native/Expo app patterns.
   - Use only the dependencies already listed in `specs/tech-stack.md`.

2. **Validate booking details**
   - Reject dates in the past and require a future time when the guest selects today.
   - Restrict time choices to 30-minute slots from 11:00 through 22:30.
   - Restrict guest count to 1-12 and require non-empty name and phone fields.
   - Show clear, accessible validation feedback and prevent continuing until the details are valid.

3. **Hand details to Pre-order**
   - Continue to the Pre-order route with valid date, time, guest count, name, and phone details.
   - Keep the selected dish or dishes and their quantities available through the transition.
   - Do not implement pre-order totals, the two-hour cutoff, kitchen start time, confirmation, or persistence in this phase.

4. **Check the guest experience**
   - Check valid and invalid form input, date/time and guest limits, and navigation with selected dishes.
   - Confirm the screen does not offer table selection or imply availability was checked.
   - Check layout on Android, iPhone, and web.
   - Run `npx tsc --noEmit`.

## Design references
- `docs/wireframes/wireframes-and-user-flow.jpg`: Book a Table form and navigation placement in the guest flow.
- `docs/uml/sequence-diagram.jpg`: booking details precede pre-order in the guest flow.
- `specs/mission.md`, `specs/tech-stack.md`, and Phase 3 in `specs/roadmap.md`.
