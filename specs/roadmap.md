# Dasturxon — Roadmap

The 16 December 2026 full implementation request approves three consecutive
phases and their concise feature specs, without intermediate questions or
reviews. The original 17 sections below remain the historical checklist.

1. [Guest experience](2026-12-16-guest-experience/plan.md) covers 1–6, 16 and media. Implemented on `phase-a/guest-experience`.
2. [Reservations and kitchen](2026-12-16-reservations/plan.md) covers 7–15. Implemented on `phase-b/reservations`.
3. [Submission](2026-12-16-submission/plan.md) covers 17 on `phase-c/submission`. Physical-device and five-guest trials remain open.

The previous phase 1 placeholders are superseded. Every drawer entry opens a
working destination. See [validation](../docs/validation/submission.md) for current results.

## Original working agreement and milestone checklist

- Follow [AGENTS.md](../AGENTS.md). Work on one phase at a time on its own
  Git branch. Ask questions before writing or changing any spec.
- For each feature, prepare `plan.md`, `requirements.md` and `validation.md`
  in `specs/YYYY-MM-DD-feature-name/`. Wait for the user's approval of all
  three before coding. Approval of this roadmap does not start a feature.
- Follow the [mission](mission.md), [tech stack](tech-stack.md),
  [screen sketches](../docs/wireframes/IMG_20261216_145624.jpg) and
  [booking flow](../docs/wireframes/IMG_20261216_150605.jpg).
  Use the [class diagram](../docs/uml/IMG_20261216_162146.jpg) for data and
  the [sequence diagram](../docs/uml/IMG_20261216_161849.jpg) for behavior.
- For every phase, run its check and `npx tsc --noEmit`, record the result
  and explain which screen and button to use. Check new screens on Android
  and iPhone with large text and all three languages once available.

## Phase 1 — Navigation and brand

- [x] After feature approval, retire the Expo example screens with
      `npm run reset-project`. Set the display name to Dasturxon and apply
      the burgundy and cream palette, Playfair Display headings, Inter text
      and large controls from the [design board](../docs/design/a_polished_realistic_ui_concept_board_for_a_resta.png).
- [x] Add Home, Menu, My Bookings and Help tabs plus the hamburger menu.
- **Check** — Open each tab, verify its title and selected state, then open
  and dismiss the hamburger menu without losing the current tab.

## Phase 2 — Settings and language

- [x] Add Settings and a Language shortcut in the hamburger menu. Offer
      English, Russian and Uzbek. Save the choice with AsyncStorage.
- **Check** — Switch through all three languages. Restart and verify that
  the tabs, menu and Settings still use the last choice.

## Phase 3 — Home and food carousel

- [x] Show the logo, realistic food photos, position dots and daily hours of
      11:00–23:00. Link **View Menu** to the Menu tab. Give **Book a Table**
      a screen with a title and a back button. Phase 7 adds the form.
- **Check** — Watch two smooth changes three seconds apart and a wrap to
  the first image. Verify each button opens the correct screen title.

## Phase 4 — Menu and search

- [x] Load local menu items with photos, names and UZS prices. Support All,
      individual categories, text search and a clear empty result.
- **Check** — From **View Menu**, filter to main dishes and find shashlik at
  30,000 UZS. Try a missing dish and clear the search to recover the list.

## Phase 5 — Dish details

- [x] Open a dish to see its photo, description, unit price and preparation
      time. Add quantity controls and show the subtotal.
- **Check** — Open plov, verify 60 minutes and 45,000 UZS, increase to two
  portions for 90,000 UZS, then go back to the same filtered menu.

## Phase 6 — Favorites

- [x] Let guests save or remove dishes and reopen them from **Favorites**
      in the hamburger menu. Persist favorite dish IDs with AsyncStorage.
- **Check** — Save a dish, change language and restart. Verify the same
  dish opens in the new language. Remove it and check the empty list.

## Phase 7 — Date, time and party size

- [x] Open **Book a Table** from Home. Choose today or a later date, a
      future start on the hour or half hour in Tashkent time and a positive
      number of guests.
- **Check** — On a future date, accept 11:00 and 21:30. Reject 22:00 because
  a 90-minute visit would run past closing. Reject past slots and zero guests.

## Phase 8 — Availability and alternative times

- [x] Use 12 numbered tables with seat counts and sample reservations.
      Check capacity and the full visit for overlaps. When no table fits,
      suggest free times for the same party and recheck the chosen slot.
- **Check** — With only 19:00 bookings on all suitable tables, verify that
  18:30 and 19:30 are blocked while 17:30 and 20:30 work. If no table is
  large enough at any time, explain why without suggesting impossible times.

## Phase 9 — Interactive table selection

- [x] On **Choose a Table**, follow the [12-table plan](../docs/design/a_close_up_top_down_isometric_3d_rendered_restaur.png).
      Show numbers, capacities, a text legend and smooth highlights for green
      available, red occupied, grey unsuitable and gold selected tables.
- [x] Show the selected table summary. **Reserve Table** keeps the choice
      in the draft until the guest confirms.
- **Check** — Red and grey tables cannot be selected. Choose two green
  tables in turn and verify only the latest is gold. Change the visit so
  that table is no longer eligible and verify the selection clears.

## Phase 10 — Floor plan gestures

- [x] Support pinch zoom and pan across the 2.5D restaurant, keeping table
      labels, highlights and touch areas aligned.
- **Check** — Zoom, drag to an edge, select a visible table and zoom out.
  Verify its number and capacity match the summary. A drag alone selects nothing.

## Phase 11 — Table-only confirmation

- [x] Review the visit, collect a demo name and phone number, then recheck
      availability on **Confirm Booking**. Save the confirmed booking once
      with AsyncStorage and show its reference on **Booking Confirmed**.
- **Check** — Book without food less than two hours ahead. Tap confirm twice
  and verify one reference. Restart and check the table is unavailable for
  that visit. If saving fails, the screen must not report success.

## Phase 12 — My Bookings and cancellation

- [x] Link **Go to My Bookings**, the tab and the side menu to the same
      Upcoming and Past lists. Show the reference, status, date, time, party
      size and table. Allow cancellation before arrival.
- **Check** — Reopen a saved booking, cancel it and restart. Verify the
  cancelled status and released slot. A past booking cannot be cancelled.

## Phase 13 — Optional pre-order and totals

- [x] Support both routes in the sketches. Guests can choose dishes from
      Menu before booking or add them after choosing a table. Keep one draft
      across **Dish Details**, **Add to Pre-order** and **Add More**.
- [x] Update quantities, subtotals and the UZS total. Allow skipping food.
      Explain the two-hour cutoff and offer a later time or table-only visit.
- **Check** — From both routes, add one plov and two Achichuk salads for
  75,000 UZS. Remove one salad for 60,000 UZS. Removing all dishes leaves
  a valid table-only draft.

## Phase 14 — Pre-order confirmation and kitchen handoff

- [x] Recheck the deadline and table at confirmation. Create the itemized
      pre-order, calculate the cooking start time and simulate kitchen
      acceptance before saving and showing the confirmation number.
- [x] Show dishes and quantities on **Booking Confirmed** and **My Bookings**.
- **Check** — For 19:00, accept food at 17:00 and block it at 17:01 even
  if added earlier. Check the saved items after restart. A table-only booking
  creates no kitchen order.

## Phase 15 — Read-only Kitchen screen

- [x] Open **Kitchen** from the hamburger menu on the same device. List
      active pre-orders with every dish, quantity, booking time and cooking
      start time. Label the simulation and provide no editing controls.
- **Check** — For a 19:00 booking with one plov and two salads, verify both
  quantities and the 18:00 cooking start. Cancel in My Bookings and verify
  the kitchen entry disappears, including after restart.

## Phase 16 — Help and About

- [x] Explain booking, table colors, the food deadline and cancellation in
      **Help**. Describe Dasturxon and the local demo in **About**.
- **Check** — Open Help from the tab and the hamburger menu. Verify both
  explain the same rules. Open About and read the demo limits in each language.

## Phase 17 — Homework validation

- [ ] Run the [usability and booking tests](mission.md#how-we-will-evaluate-the-homework)
      with five first-time users and test the complete flow on Android and
      iPhone. Check all three languages, larger text, restart and cancellation.
- **Check** — Record actual passes and failures against each target. Verify
  whether at least four of five guests complete the tasks unaided. Keep
  future restaurant outcomes separate from these homework results.

## Beyond this roadmap

Consider real restaurant coordination, accounts, online payments, push
notifications, reviews and loyalty points only after the MVP.
