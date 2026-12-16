# Dasturxon — Mission

## Why

Silk Road Kitchen is a family restaurant in Tashkent. On busy Friday and
Saturday evenings, no-shows leave tables empty while other guests can wait
40 minutes for plov that takes an hour to cook.

Dasturxon lets guests confirm a table or release it when plans change.
Advance orders tell the kitchen what to cook, how much to prepare and when
to start so that main dishes can be ready when guests arrive.

## Who it serves

| Stakeholder | What they need |
|---|---|
| Guests | See realistic food photos and clear UZS prices, choose a time and a suitable table, and find proof of their booking. |
| Malika and the kitchen staff | Receive pre-orders at least two hours before arrival, with each dish, quantity, booking time and cooking start time. |
| Aziza, the manager | A short, clear booking flow with large buttons and readable text that her parents can use on Android and iPhone. |
| Dilshod, the owner | Fewer tables lost to no-shows and more main dishes ordered early enough for the kitchen to plan ahead. |

## What the first version does

The Introduction to IT Homework 13 MVP simulates the guest and kitchen
experience on **one device**. Its confirmation numbers and kitchen records
belong to the demo. They do not reserve real tables or contact the restaurant.

1. **Explore.** Home shows Dasturxon branding, a smooth food photo carousel
   that advances every three seconds, daily hours, **Book a Table** and
   **View Menu**. Guests can browse categories, search, save favorites and
   see each dish's photo, description, preparation time and price in UZS.
2. **Choose a visit.** Start from Home or the menu. Pick a date, time and
   party size. The restaurant opens daily from 11:00 to 23:00 Tashkent time.
   Visits last 90 minutes and start every 30 minutes. If no suitable table
   is free, offer available times and check the guest's new choice.
3. **Choose a table.** Zoom and pan a realistic 2.5D plan of 12 tables.
   Each table shows its number and seat count. Smooth highlights show
   available tables in green, occupied ones in red, unsuitable ones in grey
   and the selected one in gold. Only a free table that fits can be selected.
4. **Optionally pre-order.** Add dishes, change quantities, remove items
   and review the UZS total. With less than two hours left, guests can
   still book a table without food.
5. **Confirm.** Review the visit and enter a demo name and phone number.
   For a pre-order, the app simulates kitchen acceptance before it displays
   a confirmation number. **Go to My Bookings** opens the saved reservation.
6. **Manage bookings.** Guests can review upcoming and past visits, check
   the table and dish quantities, and cancel before arrival. Cancellation
   frees the table and removes its dishes from the active kitchen list.
7. **Check the kitchen.** A separate, read-only Kitchen screen on the same
   device shows the booking time, cooking start time and itemized quantities
   for each active pre-order. Staff do not need to approve it manually.

The bottom tabs are **Home**, **Menu**, **My Bookings** and **Help**.
The hamburger menu includes **My Bookings**, **Favorites**, **Settings**,
**Language**, **About** and **Help**, plus access to the Kitchen demo.
Guests can switch between English, Russian and Uzbek. Bookings, favorites
and the language choice survive an app restart.

## Outside the MVP

Accounts, sign-in, online payments, push notifications, reviews and loyalty
points are outside the first version. Bookings stay on the device. The demo
has no server, shared database or live connection to the restaurant.

## How we will evaluate the homework

These are test targets. Record the results during validation on Android and
iPhone. Use fictional contact details.

| Test | Passing result |
|---|---|
| Give five first-time users a date, time and party size. Ask them to find a dish price, reserve a suitable table and reopen the confirmation unaided. | At least 4 of 5 complete all three tasks and can show the correct price and confirmation number. |
| Try a full slot, a table with too few seats and a conflicting booking. | All three cases prevent an invalid confirmation. A free alternative, when one exists, leads back to table choice. |
| Try ordering 120 and 119 minutes before arrival. | The first order succeeds. The second is blocked, and a table-only booking still works. |
| Confirm one plov and two Achichuk salads for 19:00. | The total is 75,000 UZS. The kitchen shows both quantities, 19:00 arrival and an 18:00 start for the one-hour plov. |
| Save a favorite, switch language, restart, cancel the booking and restart again. | The favorite, language, reference and cancelled status persist. The table is free and the active kitchen order is gone. |

## Future restaurant goals

In a live trial, Dilshod could track the no-show rate, the share of bookings
with pre-ordered mains and the time from arrival to serving those dishes.
The goals are fewer no-shows, more early orders and shorter waits on busy evenings.
The single-device demo cannot measure those business outcomes.
