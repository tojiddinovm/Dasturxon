# Dining room artwork

[The unmarked room](../assets/images/room.jpg) is a 1402 × 1122 JPEG.
OpenAI's built-in image generation tool adapted the [supplied plan](design/a_close_up_top_down_isometric_3d_rendered_restaur.png).
All numbers, availability colors and interactions belong to the app.

Coordinates use the upper left of the image as the origin. Multiply x and
width by the rendered width, and y and height by the rendered height.
These are approximate tabletop dimensions. Tap targets can extend beyond them.

| Table | Center x | Center y | Width | Height | Shape |
| --- | --- | --- | --- | --- | --- |
| 1 | 0.302 | 0.285 | 0.103 | 0.057 | rectangle |
| 2 | 0.546 | 0.285 | 0.107 | 0.057 | rectangle |
| 3 | 0.770 | 0.285 | 0.108 | 0.057 | rectangle |
| 4 | 0.263 | 0.551 | 0.064 | 0.166 | rectangle |
| 5 | 0.446 | 0.459 | 0.093 | 0.086 | round |
| 6 | 0.634 | 0.459 | 0.093 | 0.086 | round |
| 7 | 0.821 | 0.459 | 0.093 | 0.086 | round |
| 8 | 0.511 | 0.638 | 0.130 | 0.070 | rectangle |
| 9 | 0.730 | 0.638 | 0.130 | 0.070 | rectangle |
| 10 | 0.467 | 0.839 | 0.090 | 0.078 | rectangle |
| 11 | 0.658 | 0.839 | 0.090 | 0.078 | rectangle |
| 12 | 0.842 | 0.839 | 0.090 | 0.078 | rectangle |

## Generation prompt

Edit the supplied photo-realistic 2.5D top-down restaurant interior rendering for a mobile booking app. Deliver a clean landscape base image of the room alone filling the entire image. Remove all UI, phone status bar, buttons, text, digits, legend, card, navigation and highlights. Crop away the bottom controls and use a landscape aspect ratio of 5:4. Restore the occupied regions seamlessly. All tabletops are natural warm polished walnut with small ivory place settings and NO green, red or gold overlay, no labels, no markings. Keep the same camera, realistic materials, warm light, plants, windows, shadows, wall details and the entrance by the reception counter at lower left. Keep exactly the same layout of TWELVE tables. Across the top three rectangular booth tables in front of three sofas, in the middle left a single tall rectangular table with eight chairs, across the upper middle to the right three small round tables, below those two horizontal rectangular tables, and across the bottom exactly three small rectangular booth tables. Keep clear aisles, premium Uzbek decor and the same high level of detail. No people. Output just the room, edge to edge.
