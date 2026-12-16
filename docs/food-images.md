# Food photography

Created for the Dasturxon demo using OpenAI’s built-in image generation tool on 16 December 2026. The dishes are illustrations of the sample menu. The app loads the JPEGs in [assets/food](../assets/food/) locally.

| Source | JPEG files | Size in pixels |
| --- | --- | --- |
| Carousel sheet | `plov.jpg`, `achichuk.jpg`, `manti.jpg`, `shashlik.jpg` | 764 × 508 |
| Menu sheet | `lagman.jpg`, `samsa.jpg`, `shurpa.jpg`, `bread.jpg`, `tea.jpg`, `compote.jpg`, `baklava.jpg`, `chakchak.jpg` | 412 × 307 |

<details>
<summary>Carousel prompt</summary>

> Generate a landscape high resolution gastronomic food photograph diptych grid, 3:2 landscape aspect for the entire sheet. Exactly FOUR independent equally sized landscape scenes in a precise 2 by 2 grid. No borders, no margins, no gaps, no words, no numbers, no labels, no hands at all. Each photograph must be separate. Four artisanal dishes from the same authentic Uzbek family restaurant in Tashkent. Food magazine cover photography, inviting warm golden directional natural light, deep walnut wooden table and attractive handmade cobalt and white Uzbek painted ceramic tableware, subtle textiles and soft bokeh in the background. Fresh and realistic juicy ingredients in vivid natural colors and sharp focus. Each dish carefully framed from 40 degrees, prominently centered on its own plate filling most of frame, slight breathing room all around for flexible cropping. Beautifully composed images for a high-end restaurant.
>
> Top left — Tashkent plov, a majestic mound of glistening golden long-grain rice with browned lamb chunks, golden orange carrot strips, chickpeas, one whole roasted garlic bulb crowning the top. Gentle wisps of steam, beautiful rich texture of rice in the foreground.
>
> Top right — traditional Uzbek achichuk salad, juicy red ripe tomatoes cut into thin wedges with thin translucent white onion rings, slices of green chili, scattering of fresh green herbs in a fine ornamental bowl.
>
> Bottom left — six beautiful traditional steamed manti dumplings, delicate soft pale dough with pinched pleated folds, a little drizzle of yoghurt, fresh dill.
>
> Bottom right — shashlik, juicy browned lamb cubes with light charcoal grill marks threaded on three parallel metal skewers, laid diagonally across decorative platter with sliced white onion, red grilled tomatoes and green parsley.
>
> Make each of the four photographs landscape, one each quarter, touching edge-to-edge at center of image. No overlaps. No typography.

</details>

<details>
<summary>Menu prompt</summary>

> Create one high-resolution food photo atlas, 3072 x 3072 square or highest available resolution. It is a precise contact sheet of exactly TWELVE independent landscape food photographs. Layout: 3 equal columns by 4 equal rows. Each photograph is a separate wide 4:3 scene meeting its neighbors edge-to-edge at 1/3, 2/3 width and 1/4, 1/2, 3/4 height. Absolutely NO gaps, margins, separators, borders, labels, numbers or typography. No hands. No overlap across scenes. Each photograph should be editorial, authentic and mouthwatering as if shot on a full frame camera by an excellent restaurant photographer in Tashkent. Soft warm side light, deep walnut wood table and artisanal cobalt and white Uzbek painted ceramic tableware, restrained napkins in bokeh, true food textures and richly colored ingredients. Natural warm lighting and clean realistic colors. Slightly elevated close-up 45 degrees with dish centered and clearly visible filling most of each frame but leave breathing space for a wider crop, use sharp focus on all main ingredients.
>
> Strict arrangement from top left to bottom right:
>
> Row 1: left — Uzbek plov with glistening golden long grain rice, brown lamb chunks, golden carrot strips, chickpeas, whole garlic bulb on top, in a blue Uzbek platter; center — Uzbek achichuk salad, vivid juicy thin red tomato wedges thinly sliced white onions green chili scattered fresh herbs in a shallow bowl; right — traditional steamed Uzbek manti dumplings, pleated pinched soft pale dough parcels with drizzled yogurt and herbs.
>
> Row 2: left — shashlik, chargrilled juicy browned lamb cubes on three metal skewers diagonally across the image on a decorative plate with sliced onions, herbs and grilled red tomato; center — lagman in a large blue bowl, thick hand-pulled noodles under beef and red and green peppers in rich sauce; right — flaky golden baked triangular Uzbek samsa pastries topped with black and white sesame, one cut to reveal meat.
>
> Row 3: left — shurpa clear rich broth with lamb on the bone, potatoes, carrots and parsley, in a deep blue bowl; center — Uzbek non traditional round flatbread, burnished golden brown raised rim stamped floral patterned center with seeds on natural linen; right — blue and white Uzbek teapot with matching handleless small tea bowl filled with light green tea.
>
> Row 4: left — a clear glass of deep ruby sour cherry compote with cherries at bottom, with pitcher nearby; center — golden diamond shaped walnut baklava with thin layers of pastry drizzled with honey on a plate, walnuts on top; right — Uzbek chak chak, little crisp short fried dough sticks in a golden honey-bound mound with a few crushed nuts sprinkled on top.
>
> Ensure EXACTLY 3 equal columns and 4 equal rows!

</details>
