# Phase 1 — Requirements

**Historical scope, superseded by the approved guest experience** · Navigation and brand

## R1. Brand and layout

- Use **Dasturxon** as the app display name. Use burgundy `#8B1E22` for
  primary actions, headings and selected navigation on cream `#F6EDE3`.
- Use locally bundled Playfair Display for headings and the text wordmark.
  Use Inter for controls and labels, with an 18-unit base text size.
- Keep the four screens in English. Each shows one heading, a top-left
  hamburger button and bottom navigation. Leave the rest of the screen
  clear. Omit descriptions, decorative labels, filler text and sample data.

## R2. Bottom tabs

Open on **Home** with the side menu closed. Show all four tabs in this
order, each with a simple icon and its full label.

| Tab label | Icon | Screen heading |
|---|---|---|
| Home | House | Dasturxon wordmark |
| Menu | Fork and knife | Menu |
| My Bookings | Calendar | My Bookings |
| Help | Circled question mark | Help |

Tapping a tab displays its screen. Exactly one tab is selected. Distinguish
it with burgundy and a filled or heavier icon so selection is clear without
color. Tapping the current tab keeps the same screen.

## R3. Left-side menu

The hamburger button on every tab opens a cream panel that slides in smoothly
from the left as the background dims. Show the Dasturxon wordmark and a
close button (×) at the top. Show these seven entries in order.

| Entry | Phase 1 behavior |
|---|---|
| My Bookings | Close the panel and select the My Bookings tab |
| Favorites | Disabled |
| Settings | Disabled |
| Language | Disabled |
| About | Disabled |
| Help | Close the panel and select the Help tab |
| Kitchen | Disabled |

Keep disabled entries visible and muted. Tapping one leaves the panel open
and the current tab unchanged. Do not add status captions or blank routes.

The close button, a tap on the dimmed background or Android Back slides the
panel out and fades the backdrop away. Dismissal preserves the active tab.
While open, the panel blocks interaction with the screen behind it.

## R4. Readability and access

Respect screen edges and system bars. Support larger system text without
clipping labels or hiding controls. Give each interactive control at least
48 × 48 layout units of touch area. Provide accessible names for the open
and close buttons and expose selected and disabled states to screen readers.
