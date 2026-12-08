# UI inventory

This file lists the UI that the reference mockups use. The reference is a
set of 57 screens for a multimedia shop, made in 2012. We do not copy its
brand, logo, product art or personal data. We take its structure, its
components and its states, and we build them as eStore.

Use this file to plan each phase. When a component is in the list below,
build it to the states that the mockups show. When the system differs from
the mockups, the "Differences" section tells you which side wins.

## Method

- We looked at every screen: account, orders, preorders, catalog, product
  lists, shops, about, FAQ, vacancy form, contacts, promotions, bonus
  program, checkout (login, payment, review), news, search and e-mail.
- We read colors and sizes from the PNG pixels with a script, not by eye.
  The values in "Measurements" are those readings.
- Font sizes are estimates from the screenshots. They are accurate to
  about 1 px.

## Measurements

### Color

| Role in the mockups | Measured | eStore token today | Match |
| :-- | :-- | :-- | :-- |
| Header yellow, top → bottom | `#ffbd00` → `#ffa500` (gradient) | `yellow.500` `#ffbe00` | yes (flat) |
| Primary button yellow | `#ffc400` → `#ffb600` (gradient) | `yellow.500` | yes (flat) |
| Category bar, darkest surface | `#1c1c1c` | `gray.900` `#1c1c1c` | exact |
| Dark panels, stepper, sidebars | `#363636` | `gray.800` `#2a2a2a` / `gray.700` `#3c3c3c` | between two steps |
| Page background | `#dfdfdf` | `background.page` = `gray.50` `#f7f7f7` | **no** |
| Tile and inset background | `#f7f7f7` | `gray.50` | exact |
| Body text | `#3b3b3b` | `gray.700` `#3c3c3c` | yes |
| Heading text | `#000000` | `text.primary` = `gray.900` | close enough |
| Discount, countdown, warning text | `#b82a55` | `red.500` `#d4234a` | **no** (mockup is more crimson) |
| Accent text on dark panels | `#ffb500` | `yellow.500` | yes |

### Size

| Element | Measured height | eStore today |
| :-- | :-- | :-- |
| Primary button, compact ("Показать еще", "+ еще один") | 26–37 px | small 32 |
| Primary button, form | 40–44 px | medium 40 |
| Secondary button, large ("Отправить анкету", product link) | 46–54 px | large 48 |
| Primary CTA, checkout ("Оплатить заказ") | 65 px | none |
| Text field, modal form | 45–46 px | large 48 |
| Text field, dense form | about 30 px | none (smallest is 40) |
| Filter chip (pill dropdown) | 40–48 px | none |
| Social connect button | 46 px | none |
| Button and field corner radius | 3–4 px | `radius.8` |
| Chips, social buttons, "quick order" button | full pill | `radius.full` |

### Contrast (WCAG 2.2)

| Pair used in the mockups | Ratio | Result |
| :-- | :-- | :-- |
| White text on yellow button | 1.60 : 1 | **fails** |
| `#1c1c1c` text on yellow button | 10.67 : 1 | passes |
| `#b82a55` on white | 6.00 : 1 | passes |
| `#ffb500` on `#363636` | 6.83 : 1 | passes |
| Light field label (`#bdbdbd`) on white | 1.88 : 1 | **fails** |

## Global shell

Every page uses the same frame. These are organisms (phase 4).

- **Top bar.** Text links, a "Menu ▾" dropdown, a city selector (pin icon,
  dashed link, caret), a phone number, a promo dropdown with a red discount.
  The link to the current page shows in gray.
- **Header.** Yellow bar: logo, search field with an icon at the right,
  cart widget (icon, caption, dashed "3 items ▾" link), user block (name,
  "log out" link with icon).
- **Category bar.** Black bar, icon + bold label per item, vertical
  dividers. Two items have yellow text (preorders, promotions). The active
  item has a lighter background.
- **Page title.** Centered, bold, about 16–18 px, on the gray page.
- **Footer.** Four banner slots, copyright, city selector, large phone
  number, social icons, two columns of SEO text.
- **Sticky bottom bar.** Dark bar: "Viewed (15) ▴", "Favorites (5) ▴",
  "Online help", and a yellow square "back to top" button.

## Components

The screen numbers show where each component occurs. "States" lists only
what the mockups show.

### Atoms (phase 2, done; see "Differences")

| Component | Screens | Variants and states in the mockups |
| :-- | :-- | :-- |
| Button | all | primary yellow; secondary white with shadow; ghost gray pill ("Подробнее"); filled gray ("Свернуть"); with icon; icon-only square; sizes from 26 to 65 px; hover of secondary = yellow |
| Text field | 14, 22, 27 | label above; hint at the right or below; placeholder; filled; leading icon segment (social); dense and large |
| Select | 14, 20, 28 | same frame as a field + caret; three small selects for a date; compact select on product cards |
| Textarea | 14, 22-5 | full width, about 110 px |
| Checkbox | 22, 24 | checked tick is yellow; label at the right |
| Radio | 23 | 20 px circle, selected dot is yellow |
| Link | all | underlined; dashed (dropdown triggers); with arrow "→"; hover is yellow |
| Badge / count | 01, 28 | "(15)" yellow count in dark bars; age badge "12+" black square |
| Icon | all | line icons, gray by default, yellow on hover or when active |
| Rating | 02, 20, 28 | 5 stars, yellow filled, gray empty |
| Price | 02, 20, 26 | current price (bold number + regular currency); old price struck through in gray; large variant 30 px |

### Molecules (phase 3)

| Component | Screens | Variants and states |
| :-- | :-- | :-- |
| **Tabs (dark bar)** | 01, 03, 07, 10, 15, 17, 25, 28 | dark bar, active tab white; optional icon; optional count "(2)"; disabled tab |
| **Tabs (link)** | 09 | text tabs, active is bold without underline |
| **Filter chip / pill dropdown** | 01, 03, 17, 20, 25, 28 | unselected white with shadow; selected gray fill with white text; with caret; with icon (RSS) |
| **Dropdown menu** | top bar, 08 | list under a trigger; item with icon (metro line) |
| **Alphabet filter** | 01, 20, 28 | dark bar, two rows (Cyrillic, Latin), "All" and "123"; active letter is a yellow chip |
| **Stepper (checkout)** | 22, 23, 24, 27 | arrow-shaped steps; done = dark with yellow tick; current = black; next = white |
| **Accordion item** | 12, 16 | square toggle; closed gray ▸; hover yellow ▸; open yellow ▾; dashed title; body |
| **Side menu** | 12, 13, 16 | caption on white; dark items; active item yellow with an arrow; hover text yellow |
| **Search field + action** | 07, 17, 25 | field with icon + square icon button (RSS) |
| **Segmented number input** | 21 | four joined cells "0000" + button |
| **Range slider** | 07, 25 | single and double thumb; yellow fill between thumbs; ticks |
| **Schedule chips** | 08, 15 | 7 joined day chips; working day yellow, day off dark; current day marked |
| **Social connect button** | 01, 06, 22 | pill: icon segment + name + "/ connect"; connected (gray fill); hover (white, shadow) |
| **Social share row** | 18, 26, 28 | small colored squares after a "Share:" label |
| **Countdown** | 04 | black tiles with white digits, labels "days / hours" |
| **Date badge** | 03, 10, 25 | day 24 px bold, month small, year in a box |
| **Key-value list** | 01, 15 | bold label, value, small gray note; hairline between rows |
| **Load more** | 02, 17, 20, 25, 28 | yellow button with "+" that overlaps a fade at the end of a list |
| **Payment option tile** | 23 | icon, title, text, radio; hover = white and lifted; selected = radio dot |
| **Info message** | 23-2 | dark panel, yellow icon, yellow title and text |
| **Video player controls** | 20 | play/pause, yellow progress with thumb, time, volume |

### Product and content cards (phase 3, product card first)

| Component | Screens | Variants and states |
| :-- | :-- | :-- |
| **Product card** | 02, 05, 20, 21, 28, 29 | category icon circle; cover; gray info zone (meta, title, rating, red preorder note); platform select; old + current price; **hover** = lifted card with dark drawer: "Add to cart" (yellow, cart icon), "Save" (heart), share; digital variant drawer: age badge, "Download", activation link |
| Attached card | 02, 21, 28 | small card hung under a product: "Gift", "Recommended", "Bundle" with + and = connectors and a total |
| Promo card | 17, 18, 21 | image, category caption, title, bonus line, text, footer with red countdown |
| Promo tile | 02, 28 | full image + dark caption strip |
| News card | 09, 25 | image column + text column; "Hot!" label; link title; text; secondary button with icon |
| Order card | 03 | gray aside with cart button; title 24; status; delivery; totals; expanded item list |
| Preorder card | 04 | cover; title 32; price; trailer link; countdown; expanded state with warm background |
| Tier card | 21 | card image; huge "−3%" in tier color; tier name; terms |
| Friend card | 06 | photo, name, purchase count, row of product cards |

### Organisms and templates (phase 4–5)

| Component | Screens |
| :-- | :-- |
| Modal | 01-2, 13-2, 16-3, 22-3…6 (dark translucent frame, close ×; small form, success message, gallery with a thumbnail rail, quick-order form) |
| Promo hero with price strip | 20, 29 (ribbon "Recommended", play button, price strip, favorite button) |
| Order summary sidebar | 23 (user strip, "Your order" header, item rows, total) |
| Cart review table | 24 (header row, item rows with bonus caption, "bundled with" divider, dark discount rows, total, two checkboxes, 65 px CTA, "secure connection" note) |
| Timeline | 03, 10, 25 (vertical line, date badges, cards left and right) |
| Two-column auth card | 22, 27 (left form, "or" divider, right social buttons) |
| Article | 10, 26 (H1 26, lead in bold, body 14, inline images, date + back link + share) |
| Form page | 14 (sections with headings, side info panel, success page) |
| Masonry grid | 07, 17, 18, 21, 28 |
| E-mail template | 29 |

## Differences and decisions

### Fix to match the mockups

Status: items 1–6 are done. The page is `gray.200`, `border.default` is a
new `gray.300` so that lines stay visible on the page, and the dark panel is a
new `gray.750` behind `background.panel`. The gray page does not give 4.5 : 1
to secondary text, links or status colours, so only page titles go on it.
Items 7 and 8 are done: Radio with RadioGroup, Rating and Price are atoms.

1. **Page background.** The mockups put white cards on a gray page
   (`#dfdfdf`). Add a page token that maps to `gray.200` and keep
   `surface` white. Cards then need no border to stand out.
2. **Corner radius.** Buttons and fields use 3–4 px. Change
   `button.radius` and `field.radius` from `radius.8` to `radius.4`.
   Chips and social buttons stay `radius.full`.
3. **Dense field.** Add `field.height.small` (32 px) for dense forms and
   product-card selects.
4. **Extra-large button.** Add a size for the checkout CTA (64 px, text
   about 32 px). Name it `xlarge` or make it a separate CTA variant.
5. **Danger red.** Move `red.500` toward the measured crimson (`#b82a55`,
   6.0 : 1 on white). Check the dark theme value again after the change.
6. **Dark panel step.** Add a gray step near `#363636` for panels, the
   stepper and the order sidebar, or map these to `gray.800` and accept
   the small difference. Choose one before phase 3.
7. **Radio.** The mockups need it (payment tiles). Add it as an atom
   before the payment tile.
8. **Rating and Price.** These occur on every product screen. Add them as
   atoms before the product card.

### Keep as a deliberate difference

1. **Dark text on yellow.** The mockups often put white text on yellow
   buttons (1.6 : 1). eStore keeps dark text (10.7 : 1). This is an
   accessibility rule, not a style choice.
2. **Field labels.** The mockups use very light labels (1.9 : 1). eStore
   keeps `text.secondary`, which passes AA.
3. **Font size.** The mockups use 10–13 px for most text. eStore keeps a
   14 px minimum for body and 12 px for captions.
4. **No gradients.** The mockups use gradients on the header and buttons.
   eStore uses flat colors. A gradient token can come later if we need it.
5. **Hover on secondary buttons.** In the mockups a white button turns
   yellow on hover. eStore keeps hover inside the same variant (secondary
   stays white and gets a darker border). A yellow hover would make two
   variants look the same.

## Phase 3 order

Build in this order, because each item uses the one before it:

1. Token changes from "Fix to match the mockups" (1–6).
2. Atoms: Radio, Rating, Price.
3. Dropdown menu → Select → Filter chip.
4. Tabs (dark bar and link variants).
5. Alphabet filter, Accordion item, Side menu, Stepper.
6. Product card with the hover drawer, then the attached-card variants.
