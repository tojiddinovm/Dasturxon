# Dasturxon

<img src="assets/images/mark.png" alt="Dasturxon" width="105">

Browse 12 Uzbek dishes, choose a table on an interactive dining room plan
and send an optional pre-order to the simulated kitchen. The app uses
React Native, Expo SDK 58, Expo Router and TypeScript.

This is a one-device homework demo. Use **fictional contact details**.
AsyncStorage saves the booking and its items, favorites, language and
slideshow setting locally without encryption. The draft lasts until the
app closes. There are no accounts, payments or real reservations.

## Run

Use Node.js 24 or later for the tests. From the repository root, run

```sh
npm ci
npx expo start
```

Scan the QR code with a compatible Expo Go installation, or press **w**
for the browser. Use the same device or browser origin to revisit saved data.

To preview the production web version locally, run

```sh
npx expo export --platform web
npx expo serve dist --port 8097
```

Open [Dasturxon](http://localhost:8097). Use **☰ → Language → Русский** for
Russian or **O‘zbekcha** for Uzbek. Return with the top-left arrow.

## Try the Friday dinner

1. On **Home**, tap **Book a Table**. Choose a future Friday at **19:00**
   for **4** guests, at least two hours before arrival.
2. Tap **Choose a Table**, select green table **8** and tap **Reserve Table**.
3. Choose **View Menu → Plov → Add to Pre-order**. Use **Add More Dishes**
   to open **Achichuk Salad**, tap **+** once and add it.
4. Check **75,000 UZS**, tap **Continue**, enter a fictional name and phone
   number and tap **Confirm Booking**. Open **Go to My Bookings**.
5. Open **☰ → Simulated Kitchen**. The plov starts at **18:00** and the
   salads at **18:50**. To release the table, open **My Bookings**, select
   the reference and choose **Cancel Booking → Yes, cancel** before arrival.
   The reference stays under **My Bookings → Cancelled**.

Try a Saturday at **19:00** to see alternative times. The demo books all
tables for that slot. Visits last 90 minutes and start on the hour or
half-hour from 11:00 through 21:30 in Tashkent. Within two hours, use
**Skip Pre-order** for a table alone.

**Menu** also starts a pre-order before a table is selected. Use the heart
to save a dish. **☰ → Language** switches English, Russian and Uzbek.
**Settings** controls autoplay, and **Help** explains the rules.

## Verify

```sh
npm test
npx tsc --noEmit
```

The [validation log](docs/validation/submission.md) separates automated tests,
browser observations, bundle exports and checks still awaiting devices.
See the [roadmap](specs/roadmap.md), [original design and media](docs/README.md),
[menu data](src/catalog.ts) and [reservation rules](src/booking.ts).

## Original brief

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."
