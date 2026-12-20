# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and make the code easier to maintain. |
| Framework | React Native with Expo | One codebase supports Android and iPhone. |
| Navigation | Expo Router with tabs | File-based navigation supports the persistent Home, Menu, and My Bookings areas and the booking flow screens. |
| Data | Mock data in TypeScript files | No backend is required for the first version. |
| Saving bookings | AsyncStorage | Stores bookings and their pre-orders locally on the device. |
| Styling | React Native StyleSheet | Supports consistent layouts, readable fonts, and restaurant brand colours. |

## Data model

Use the following model, based on `docs/uml/class-diagram.jpg`. IDs may be added in TypeScript to identify locally stored records; they are not shown in the diagram.

### Customer
- `name: string`
- `phone: string`
- `makeBooking(): Booking`

A customer can make zero or more bookings. Each booking has one customer.

### MenuItem
- `name: string`
- `category: string`
- `price: number` — whole UZS amount
- `prepMinutes: number`
- `image: string`
- `description: string` — included for the dish details shown in the wireframe

A menu item exists independently of an order.

### Table
- `number: number`
- `seats: number`
- `isFree(date: string, time: string): boolean`

The class diagram includes a table availability operation, but the MVP has no server or reliable availability data. Do not expose table selection or call local/mock results real availability. Booking records therefore do not require an assigned table in the MVP.

### Booking
- `date: string`
- `time: string`
- `guests: number`
- `status: BookingStatus`
- `customer: Customer`
- `confirmationNumber: string`
- `preOrder?: PreOrder`
- `confirm(): void`
- `cancel(): void`

Each booking belongs to one customer. A booking has zero or one pre-order; a pre-order cannot exist without its booking. Guest confirmation creates the booking in `confirmed` status. `requested` remains a valid status for records created by other supported flows; cancellation sets status to `cancelled`.

### BookingStatus

String union or enum with exactly these values:
- `requested`
- `confirmed`
- `cancelled`

### PreOrder
- `created: string` — date and time created
- `items: OrderItem[]`
- `total(): number`
- `startTime(): string`

A pre-order consists of one or more order items and belongs to one booking. Enforce that it is submitted at least two hours before the booking time. `total()` is the sum of all item subtotals. `startTime()` is the booking time minus the greatest `prepMinutes` among the ordered menu items.

### OrderItem
- `quantity: number`
- `menuItem: MenuItem`
- `subtotal(): number`

Each order item refers to one menu item. A pre-order contains one or more order items; represent repeated dishes as a quantity on the item rather than duplicate menu items.

## Persistence and behavior
- Store bookings, customer details, booking status, confirmation number, and nested pre-order/order items in AsyncStorage.
- Treat the menu and any table records as mock data. Do not use mock table availability to promise a reservation or assign a table.
- Store prices as whole UZS amounts. Display them with the `UZS` currency label.
- Keep booking confirmation and cancellation available offline on the device.

## Running the app
- Run `npx expo start`.
- Scan the QR code with Expo Go on your phone.
- Press `w` in the terminal to open the app in a web browser.

## What we are not using
- No backend server or database in the first version.
- No online payment integration.
- No external authentication service.
- No cloud synchronization.
