# Dasturxon — Tech stack

## Tools for the first version

Use the existing Expo project. Keep screens small, use plain TypeScript types
for data and put calculations in short functions that can be tested separately.

| Layer | Choice | Why |
|---|---|---|
| Language and framework | TypeScript, React Native and Expo | Type checking and one codebase for Android and iPhone. |
| Navigation | [Expo Router](https://docs.expo.dev/router/advanced/tabs/) with file-based tabs and a stack for detail screens | Keep four main destinations visible and let guests return to a draft. Use a simple side menu for secondary destinations. |
| Screen state | React state and a shared booking draft | Keep the selected visit, table and dishes together while moving between screens. |
| Sample data | Local TypeScript files for dishes, tables and example occupied slots | Make the full, available and unsuitable cases repeatable without a server. |
| Persistence | [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/) (`@react-native-async-storage/async-storage`) | Restore bookings with their pre-orders, favorite dish IDs and language after restart. |
| Styling and type | React Native `StyleSheet` and [expo-font](https://docs.expo.dev/versions/latest/sdk/font/) | Apply the same colors, bundled fonts and legible controls on both platforms. |
| Photos and carousel | Local photos and [expo-image](https://docs.expo.dev/versions/latest/sdk/image/) | A three-second timer changes the photo with a smooth crossfade. |
| Floor plan | A 2.5D restaurant image, tappable overlays, [react-native-gesture-handler](https://docs.expo.dev/versions/latest/sdk/gesture-handler/) and [react-native-reanimated](https://docs.expo.dev/versions/latest/sdk/reanimated/) | Move and zoom the room and tables together and animate their highlights. Both libraries are already in the project. |
| Languages | Small TypeScript translation dictionaries for English (`en`), Russian (`ru`) and Uzbek (`uz`) | Translate controls, messages, dish names, categories and descriptions without changing stored IDs or prices. |

AsyncStorage is approved for a future implementation phase. It stores data
unencrypted, so use fictional names and phone numbers for this demo. Save
bookings and their items together. Rebuild the kitchen list and availability
from the saved records instead of storing separate copies. Keep drafts temporary.

## Visual design

Follow the [concept board](../docs/design/a_polished_realistic_ui_concept_board_for_a_resta.png)
for a modern, minimal Uzbek restaurant style. Use burgundy `#8B1E22` for the
brand and primary actions, cream `#F6EDE3` for backgrounds and cards, restrained
Uzbek ornament and realistic food photography. Use Playfair Display for headings
and Inter for body text and buttons. Start with 18-unit body text, support
system text scaling and aim for touch targets at least 48 × 48 layout units.

Use the [detailed 12-table layout](../docs/design/a_close_up_top_down_isometric_3d_rendered_restaur.png)
as a guide for the floor plan. Use an unmarked room image with realistic
depth and lighting. Draw the controls, table numbers and highlights separately
so they can change with the visit. Position each table's number, seat count
and touch area relative to the room so they stay aligned during pan and zoom.
Include a text legend and accessible state labels so color is never the only cue.

| Highlight | Meaning for the chosen date, time and guest count | Interaction |
|---|---|---|
| Grey | Too few seats | Disabled |
| Red | Occupied during the visit | Disabled |
| Green | Free and large enough | Tap to select |
| Gold | The guest's current eligible choice | Selecting another table replaces it |

Animate changes smoothly. A drag or pinch must not select a table. Refresh
the states whenever the visit changes and clear a choice that no longer fits.

## Data model

The [class diagram](../docs/uml/IMG_20261216_162146.jpg) defines six types.
Use strings for local dates (`YYYY-MM-DD`), times (`HH:mm`) and phone numbers.
Use whole numbers for UZS, seat counts, guests, quantities and minutes.

| UML type | Fields and relationships | Behavior |
|---|---|---|
| `Customer` | `name`, `phone`. One customer may make zero or more bookings. | Contact details belong to the booking flow. No login is needed. |
| `Booking` | `date`, `time`, `guests`, `status`, one customer, one table and zero or one pre-order. | `confirm()` moves a requested booking to confirmed. `cancel()` marks it cancelled. |
| `Table` | `number`, `seats`. One table may have many bookings at different times. | `isFree(date, time)` checks the full visit against occupied intervals. |
| `PreOrder` | `items` is a list of one or more order items belonging to one booking. | `total()` adds subtotals. `cookingStartTime()` gives the first time cooking must begin. |
| `OrderItem` | A reference to one menu item and a positive `quantity`. | `subtotal()` multiplies the unit price by the quantity. |
| `MenuItem` | `name`, `category`, `price`, `preparationTime`. A dish can appear in many orders. | The same dish supplies the menu price and kitchen preparation time. |

The screens and [sequence diagram](../docs/uml/IMG_20261216_161849.jpg)
also need a unique `confirmationNumber` for each confirmed booking, a stable
dish ID, photo and description for each menu item, and layout coordinates
keyed by table number. Use `requested`, `confirmed` and `cancelled` as booking
statuses. Upcoming and Past are views based on the visit time.

## Booking and kitchen rules

1. **Check the slot.** Use Tashkent time throughout. Offer future starts every
   30 minutes from 11:00 through 21:30 so each 90-minute visit ends by 23:00.
   A table is eligible only if it is free and has enough seats for the party.
2. **Check for overlap.** Compare example occupancy and confirmed bookings
   for the same table and date. Cancelled bookings release their time.
   A 19:00 visit blocks starts at 18:30 and 19:30. A previous party may
   finish at 19:00 and the next party may start at 20:30.
   If no table fits, suggest checked alternatives for the same party, or
   explain that none are available. Recheck after a change and at confirmation.
3. **Check the food deadline.** Allow a pre-order when at least 120 minutes
   remain at confirmation. If the deadline passes while browsing, explain
   why and offer a later visit or a table without food. An empty order creates
   no `PreOrder`.
4. **Calculate the order.** Use the sketch's 30,000 UZS for shashlik. One
   45,000 UZS plov plus two 15,000 UZS Achichuk salads totals 75,000 UZS.
   In the demo, dishes can cook in parallel. Subtract the longest preparation
   time from arrival to get the kitchen start time. For 19:00 arrival, the
   order deadline is 17:00 and 60-minute plov starts at 18:00.
5. **Confirm once.** The local booking service checks the visit and creates
   a request. For food, it passes dishes, quantities, arrival and start time
   to the simulated kitchen and receives automatic acceptance. Save the
   confirmed booking with its reference before showing success. A failed
   save must not show confirmation. A repeated tap must not create a duplicate.
6. **Cancel before arrival.** Save the cancelled status, release the slot
   and remove the order from the active read-only Kitchen screen. Keep the
   booking reference and status visible in My Bookings.

## Running and checking the app

- Check the [Expo documentation for agents](https://docs.expo.dev/llms.txt)
  before using Expo APIs. Use the project's installed SDK as the version guide.
- Run `npx expo start` and scan the QR code with a compatible Expo Go app.
  Press `w` for a web preview. Check the mobile experience on Android and iPhone.
- Run `npx tsc --noEmit` before marking any phase complete.

## What we are not using

The MVP needs no backend, database, authentication, payment service, push
service, real kitchen integration or 3D engine. Get approval before adding
a library that is absent from the tools table above.
