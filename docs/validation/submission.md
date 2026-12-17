# Dasturxon submission checks

17 December 2026 · `phase-c/submission` · Windows · Node.js 26.15.0 · Expo SDK 58.1.3

The [Friday dinner walkthrough](../../README.md#try-the-friday-dinner) uses
fictional contact details. All bookings stay on the device. The test results
below cover code, rendered text and exported files. Physical device checks
and first-time guest trials are still open.

## Repeatable checks

Run the following from the project root after `npm ci`. Exported files stay
in ignored directories.

```sh
npm test
npx tsc --noEmit
npx expo export --platform android --platform ios --output-dir .expo/verify-native --max-workers 1
npx expo export --platform web --output-dir dist --max-workers 1
npx expo serve dist --port 8097
```

| Check | Result | Observation |
| --- | --- | --- |
| TypeScript | Pass | No diagnostics. |
| [Booking, catalog and storage tests](../../tests/booking.test.mjs) | Pass | 18 passed, 0 failed. The tests use fixed Tashkent dates and an in-memory store. |
| Hours and availability | Pass | 22 half-hour starts from 11:00 through 21:30. A Saturday visit at 19:00 is full. The nearest choices are 17:30 and 20:30. Conflicts and insufficient capacity prevent confirmation. |
| Pre-order deadline | Pass | At 120 minutes the kitchen accepts food. At 119 minutes only a table can be booked. |
| Friday dinner | Pass | For four guests at table 8 at 19:00, one plov and two Achichuk salads total 75,000 UZS. The kitchen ticket starts at 18:00. |
| Restart and cancellation | Pass | Reopening the store preserves language, favorite and booking number. Cancelling before arrival releases the table, retains the reference and removes the active kitchen ticket. |
| Conflicting saves | Pass | Two attempts at one table produce one saved booking. A settings update from a second store preserves bookings and cancellations. Simulated read and write failures allow retry. |
| Android and iOS export | Pass | Expo produced a Hermes bundle for each platform. Both include the 12 dish photos, room, logo, two fonts and 28 SVG icons. These are application bundles, not installers. |
| Web export | Pass | Expo generated 23 HTML entries including 17 app screens, route aliases and system pages. |

Windows initially blocked Hermes and the web exporter did not exit cleanly
inside the sandbox. The approved local reruns of both exports exited successfully.

## Additional checks from this run

- **Screen content passed.** A temporary React server-rendering check loaded
  all 17 screen components in English, Russian and Uzbek. It checked dish
  names, prices, 12 table labels, alternative times, late and table-only
  orders, confirmation details and the kitchen before and after cancellation.
  The check supplied example app state and replaced navigation, images and
  gestures with test doubles. It did not measure layout or simulate touch.
- **Web delivery passed.** All 17 app paths returned HTTP 200 and matched
  their exported HTML. The 67 checked resources matched their local files,
  including 22 JavaScript files that passed syntax checks. All 109 files in
  the final web export matched the tested build.
- **Interactive browser walkthrough pending.** The browser control tool
  blocked the current Edge URL before the app could be inspected. Test both
  booking routes in a browser and try two tabs on the same origin. Make a
  demo booking in one tab, change language in the other and reload both.
  Check that the same reference remains. Simultaneous writes across tabs
  use Web Locks where available.

## Device checks still to run

No Android or iPhone test device was available. Record device model, OS,
text size, language and any failed step. Use fictional names and numbers.

| Scenario | Android | iPhone |
| --- | --- | --- |
| Launch, switch tabs, open and close the side menu, check Help and About in all three languages with larger text. | Pending | Pending |
| Watch the three-second carousel, swipe, change autoplay, search for shashlik at 30,000 UZS, favorite it and restart. | Pending | Pending |
| Try Saturday at 19:00 and take a suggested time. Pinch, drag and release one finger. A drag should never select a table. Check the table labels with a screen reader. | Pending | Pending |
| Start with Menu, add a dish, preview a table and go back without reserving. Check that the preview did not become a reservation. | Pending | Pending |
| Complete the Friday dinner, tap Confirm twice, restart and compare the booking with the kitchen. Check a table-only visit too. | Pending | Pending |
| Cancel before arrival, restart, verify the kitchen is clear and the table is available. Open a cancelled reference and go back to the same filter. | Pending | Pending |

## Five first-time guests

Give each guest a future date, time, party size and dish to find. Ask them
to report the price, reserve a suitable table and reopen its confirmation
without help. Use a different available slot for each person. Count a pass
only when all three tasks succeed and the price and reference match.

| Guest | Correct price | Suitable table | Reopened reference | Unaided result |
| --- | --- | --- | --- | --- |
| 1 | Pending | Pending | Pending | Pending |
| 2 | Pending | Pending | Pending | Pending |
| 3 | Pending | Pending | Pending | Pending |
| 4 | Pending | Pending | Pending | Pending |
| 5 | Pending | Pending | Pending | Pending |

No guest trials have been run. The target is at least four successes in
five trials. This demo cannot measure no-shows or waiting times at a real
restaurant.
