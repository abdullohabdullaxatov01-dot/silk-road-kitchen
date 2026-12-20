# Mission

## Why
Silk Road Kitchen loses money on busy evenings when guests book and do not arrive, and guests wait too long for dishes that take a long time to prepare. The app lets guests book a table and pre-order dishes so the restaurant can plan ahead and start preparation in time.

## What the app does
The app guides a guest through this flow:

Home → Menu → Dish Details → Book a Table → Pre-order → Booking Confirmation → My Bookings.

Guests can also use the persistent Home, Menu, and My Bookings navigation to return to those areas. Booking starts from Home. A guest chooses a date, time, and party size; enters a name and phone number; adds dishes and quantities; and confirms the booking. The app displays a confirmation number and booking details.

## Who it serves
- Guests browse the menu, view dish details and prices, book a table, pre-order dishes, and review or cancel bookings.
- Kitchen staff need dish-level pre-orders with quantities and preparation timing so they can plan food preparation.
- Restaurant staff need clear booking details and booking statuses.

The MVP is guest-facing and stores data on the device. It does not provide a staff interface or share bookings with restaurant staff.

## Scope of the first version (MVP)
- Show menu items with photos, descriptions, categories, prices in UZS, and preparation time.
- Show dish details and allow a guest to add a dish and quantity to the pre-order.
- Collect booking date, time, number of guests, customer name, and phone number.
- Do not let guests select a table or claim that a table is available. The app has no server to check table availability or assign tables.
- Require the pre-order to be submitted at least two hours before the booking time.
- Store each pre-order’s menu items and quantities, calculate item subtotals and the total in UZS, and calculate kitchen start time as booking time minus the longest preparation time among the ordered dishes.
- Save the booking and its optional pre-order locally on the device.
- On guest confirmation, create a booking with a confirmation number and `confirmed` status. Support `requested`, `confirmed`, and `cancelled` booking statuses.
- Show booking confirmation and list bookings in My Bookings, including date, time, guest count, status, confirmation number, and pre-ordered dishes and quantities when present.
- Allow guests to cancel a booking from My Bookings and change its status to `cancelled`.
- Keep navigation available for Home, Menu, and My Bookings.

## Not in the first version
- Online payment.
- User registration or login.
- Online delivery.
- Customer reviews or ratings.
- Loyalty points.
- A backend, live table availability check, server-side table assignment, or real-time synchronization.
- A staff interface for accepting or changing bookings or viewing kitchen orders.

## What success looks like
A guest can follow the full flow from Home through My Bookings, submit a valid booking with contact details and an eligible pre-order, see the confirmation number and booking details, and later cancel the booking. The app clearly communicates prices in UZS and does not imply that table availability was checked by the restaurant.
