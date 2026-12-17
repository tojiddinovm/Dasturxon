# Phase 1 — Validation

**Historical checklist** · See [the original review](../../docs/validation/2026-12-16-navigation-and-brand.md) and [current results](../../docs/validation/submission.md).

After implementation, use this checklist against the [requirements](requirements.md).
Record **Pass** or **Fail** with a short written observation for each check.
Leave untested checks **Pending** and explain why. Screenshots are optional.

## Project checks

| Check | Expected result | Result | Observation |
|---|---|---|---|
| Inspect the starter backup and active routes | `example/` contains the original screens, scripts and demo assets. No starter route is active. | Pending | |
| Inspect app configuration, shared styles and assets (R1) | The display name is Dasturxon. Both fonts and the icons are local. Colors match `#8B1E22` and `#F6EDE3`. | Pending | |
| Run `npx tsc --noEmit` | The active app and Expo types pass with no errors. Archived examples are excluded. | Pending | |

## Android and iPhone checks

Run `npx expo start` and open the app on each platform in a compatible Expo Go
version. Record the device, OS version and text setting with the observations.
Use the last column for a short note per platform where results differ.

| Check | Action and expected result | Android | iPhone | Written observations |
|---|---|---|---|---|
| 1 · Launch (R1–R2) | Open the app. Home is selected, the Dasturxon wordmark is visible and the panel is closed. | Pending | Pending | |
| 2 · Tabs (R1–R2) | Tap Menu, My Bookings, Help and Home. Check the heading, full labels and icons. Exactly one tab is selected. Tap it again and confirm the screen stays put. No extra copy appears. | Pending | Pending | |
| 3 · Open (R3) | On each tab, tap the hamburger. The panel slides in smoothly from the left, the backdrop dims and all seven entries appear in the specified order. | Pending | Pending | |
| 4 · Dismiss (R3) | On Menu, close with ×. Reopen and tap the backdrop over another tab. Each time the panel slides away smoothly and Menu stays selected. | Pending | Pending | |
| 5 · Android Back (R3) | Open the panel on Help and press Android Back. Only the panel closes. Help remains selected. | Pending | N/A | |
| 6 · Shortcuts (R3) | Choose My Bookings from the panel, then reopen it and choose Help. Each time the panel closes and the matching tab becomes active. | Pending | Pending | |
| 7 · Disabled entries (R3) | Tap Favorites, Settings, Language, About and Kitchen. Each is visibly disabled. The panel stays open and the tab stays unchanged. | Pending | Pending | |
| 8 · Readability (R4) | On a small screen, increase system text size. Verify all labels, including My Bookings, remain readable, unobstructed and reachable. Check touch areas are at least 48 × 48. | Pending | Pending | |
| 9 · Accessibility (R4) | Use TalkBack or VoiceOver. Check the open and close button names, selected tab and disabled entries. The background cannot be activated through the panel. | Pending | Pending | |

Report failed and pending checks separately. Mark Phase 1 complete only
after the project checks and all applicable mobile checks pass.
