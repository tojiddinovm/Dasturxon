# Dasturxon navigation and brand review

Tested on 16 December 2026 on `phase-1/navigation-and-brand` against the
[Phase 1 checklist](../../specs/2026-12-16-navigation-and-brand/validation.md).
Phase 1 remains open for device testing and review.

## Project checks

| Check | Result | Observation |
|---|---|---|
| Starter archive and active routes | Pass | All 34 files in `example/` match the original Git blobs, including 19 source files, 14 demo assets and the reset script. Expo generated routes for Home, Menu, My Bookings and Help without the starter Explore route. |
| Configuration, styles and assets | Pass | The display name is Dasturxon. The app uses burgundy `#8B1E22` and cream `#F6EDE3`. Both native exports include Playfair Display Bold, Inter Medium and the 15 local navigation icons. |
| `npx tsc --noEmit` | Pass | TypeScript reported no errors. The file list included all eight active TypeScript files, the generated Expo Router types and `expo-env.d.ts`. No files under `example/` were included. |

## Additional checks

| Check | Result | Observation |
|---|---|---|
| Android and iOS export | Pass | `npx expo export --platform android --platform ios` produced a Hermes bundle for each platform. |
| Web launch and tabs | Pass | In Edge on Windows, Home opened with the wordmark and the panel closed. Switching tabs updated the title and icon. Tapping Menu again kept Menu open. Each route's rendered markup had the four full labels in order and exactly one selected tab. |
| Web side menu | Pass | The seven entries appeared in order. The two working shortcuts took me to My Bookings and Help. The five muted entries stayed disabled. Both × and tapping the backdrop over Help left Menu selected. |
| Web layout and accessibility | Pass | At the browser's default text size all four labels fit across 320 and 390 pixels. At 280 pixels they used two rows. After reloading, there was no layout warning. The accessibility tree showed Open menu and Close menu, identified the disabled entries and hid the underlying tab controls while the panel was open. |

## Failed checks

None outstanding among the checks run.

## Pending Expo Go checks

No Android device was connected, no Android virtual device was installed
and no iPhone or iOS simulator was available. Device models, OS versions
and system text settings are unrecorded for both platforms.

| Checklist item | Android | iPhone | Remaining observation |
|---|---|---|---|
| 1. Launch | Pending | Pending | Check the first frame, wordmark, closed panel and selected Home tab. |
| 2. Tabs | Pending | Pending | Check the titles, icons, full labels, selection and repeat taps. |
| 3. Open | Pending | Pending | Check the slide, dimming and entry order on each tab. |
| 4. Dismiss | Pending | Pending | On Menu, try × and the backdrop over another tab. |
| 5. Android Back | Pending | N/A | Confirm Back closes the panel and keeps Help selected. |
| 6. Shortcuts | Pending | Pending | Open My Bookings and Help from the panel. |
| 7. Disabled entries | Pending | Pending | Tap all five and check that the panel and active tab stay put. |
| 8. Readability | Pending | Pending | Increase system text on a small screen. Check safe areas, scrolling, full labels and 48 × 48 minimum touch areas. |
| 9. Accessibility | Pending | Pending | Test TalkBack and VoiceOver for button names, tab selection, disabled entries and access to the background. |

For review, run `npx expo start` from the project folder and scan the QR code
in a compatible Expo Go app. From **Home**, select **Menu** and tap **☰**
at the top left. Try **My Bookings**, then open **☰** again and select **Help**.
