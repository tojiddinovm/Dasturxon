# Phase 1 — Navigation and brand

**Historical scope, superseded by the approved guest experience** · Branch `phase-1/navigation-and-brand`

Give guests a consistent way to move between Dasturxon's four main screens.
Keep this phase limited to branding and navigation on Android and iPhone.

## Implementation plan

Begin only after the user approves this plan, the [requirements](requirements.md)
and the [validation checklist](validation.md).

1. **Preserve the Expo starter.** Run `npm run reset-project` once and choose
   **Yes** to move the starter into `example/`. Keep the archive outside active
   routes and TypeScript checks. Retain strict checks for `src/` and Expo types.
2. **Set up the brand.** Set the display name in `app.json` to Dasturxon.
   Bundle Playfair Display, Inter and simple local icons. Load the fonts with
   [expo-font](https://docs.expo.dev/versions/latest/sdk/font/). Share the
   colors, text styles and control sizes using React Native `StyleSheet`.
3. **Connect the tabs.** Use one [Expo Router tab layout](https://docs.expo.dev/router/advanced/tabs/)
   in `src/app/` and one small screen per tab. Start on Home. Share the
   header and let the active route determine the selected tab.
4. **Add the side menu.** Use one shared panel in a transparent React Native
   [Modal](https://reactnative.dev/docs/modal#onrequestclose). Animate its
   horizontal position and the backdrop opacity together. Reuse the existing
   tab routes for the two working shortcuts. No new library is needed.
5. **Validate.** Run the checklist, record written observations and report
   any pending checks before marking the phase complete.

## Scope and references

Use the [handwritten screens](../../docs/wireframes/IMG_20261216_145624.jpg)
for navigation and the [design board](../../docs/design/a_polished_realistic_ui_concept_board_for_a_resta.png)
for visual styling. Follow the [mission](../mission.md), [tech stack](../tech-stack.md)
and [roadmap](../roadmap.md) for the approved labels and scope.

Phase 2 adds Settings and languages. Phase 3 adds the full logo and Home
content. Menu data, favorites, reservations, the floor plan, pre-orders,
kitchen records and persistent storage stay in their later phases.
