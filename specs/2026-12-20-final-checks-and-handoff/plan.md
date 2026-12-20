# Plan: Final checks and handoff

Date: 2026-12-20

## Goal
Review the completed guest flow against the mission and supplied designs, run the required type check, and document repository push readiness and any missing work.

## Numbered task groups

1. **Review repository readiness**
   - Confirm the working tree state and report whether it is clean.
   - Confirm `.gitignore` excludes `node_modules/`.
   - Review `README.md` for clear project, run, and app-use guidance; record gaps without adding GitHub-specific files.
   - Confirm design assets exist under `docs/wireframes/` and `docs/uml/`; record any missing expected photos or files.

2. **Compare implementation with product and design**
   - Walk through Home > Menu > Dish Details > Book a Table > Pre-order > Booking Confirmation > My Bookings.
   - Compare screens and transitions with `docs/wireframes/wireframes-and-user-flow.jpg` and `docs/uml/sequence-diagram.jpg`.
   - Compare implemented data and behavior with `docs/uml/class-diagram.jpg`, `specs/mission.md`, and `specs/tech-stack.md`.
   - Record gaps and observed behavior in this feature's `validation.md`.

3. **Run checks and record platform coverage**
   - Run `npx tsc --noEmit` and record the result.
   - Manually walk through the app in a web browser, recording results and any issues in `validation.md`.
   - Record Android and iPhone checks only if they are actually performed. The owner plans to try Expo Go on a phone; simulator checks are unavailable.
   - Use no new test tools or libraries.

4. **Prepare handoff notes**
   - Summarize check results, known gaps, and whether the repository is ready to push in `validation.md`.
   - Report any remaining work needed for merge readiness.

## Out of scope
- Adding GitHub workflows, templates, or other GitHub-specific files.
- Adding libraries or test tools.
- Claiming Android or iPhone validation unless performed.
- Changing product scope or design specs.
