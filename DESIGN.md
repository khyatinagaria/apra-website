# APRA Store Design System

Status: adopted 2026-12-23, replacing "Doodh Pop". Every page of the APRA store follows these rules.

## 1. Direction
A clean, professional food shop in the APRA brand kit colours. The page is white and quiet; the colour comes from the products and from APRA's own Canva ads.
- **Product first.** Real packs, large, on food backgrounds or on the colours of their ad.
- **One tap to buy.** Every card has its size, price and a full-width button.
- **Speak like a shopkeeper.** Short copy, with Hindi where it helps. Headlines come from the Canva ads.

## 2. Colour
| Role | Token | Hex |
|---|---|---|
| APRA red, brand kit (strip, buttons, footer, selected state) | `--red` | `#E31E24` |
| APRA white, brand kit (text on red) | `--on-red` | `#FEFEFE` |
| Red, pressed | `--red-dark` | `#B9141A` |
| Background / quiet band | `--bg` / `--surface` | `#FFFFFF` / `#F7F5F2` |
| Text / muted / border | `--fg` / `--muted` / `--border` | `#211A18` / `#665C57` / `#E4DFD8` |
| Vedanti Natural tag, WhatsApp, cash on delivery | `--leaf` | `#1B7F46` |

Each product group also has the wall, table, word and text colours of its Canva ad, in `ART` in `index.html`. They are used only on slides, round category buttons and product pictures.
Light only: Khyati asked for a light background on 2026-11-18. Do not add a dark theme.

## 3. Type
- Headings: Radley (the font of the Canva ads), regular weight.
- Everything else: Nunito Sans. Hindi: Noto Sans Devanagari, bold for the big ad words.
- Prices are bold Nunito Sans, never grey, never under 15px.

## 4. Shape and motion
- Radius 8px on buttons and fields, 12px on cards. Only category buttons and icon buttons are round.
- 1px borders, no shadows on cards. Packs have a soft shadow so they stand on their background.
- Motion 150 to 250 ms, and none when `prefers-reduced-motion` is set. Slides move only when the shopper moves them.

## 5. Components
- **Header:** red strip, search, logo in the centre, cart, then the category menu.
- **Slides:** one ad each: line, product, button, big Hindi word behind the pack.
- **Category buttons:** the round Canva designs with a gold ring (`images/cat`). They glide past in one sliding row, 96px on a computer and 72px on a phone, and wait under a mouse or finger. Tap to show that group, tap again for everything.
- **Product card:** one card per product with a size menu. The button turns into a − 2 + stepper. A product without a price shows "Price on WhatsApp".
- **Vedanti Natural** products carry a green tag. There is no separate brands section (removed at Khyati's request on 2026-12-23).

## 6. Imagery
- The pack is always APRA's real pack shot, cut out. Its label is never redrawn or generated.
- Backgrounds behind packs are generated in Canva (Khyati asked for this on 2026-12-23) and show only food. Each product has two: an ingredient close-up (`images/bg`) and the colours of its Canva ad with the big Hindi word (`images/word`). Packs are in `images/packs`, cut out of the Canva product file.
- The background changes on hover on a computer, with the round button on a card, and with a tap on the picture on a product page.
- Lifestyle photos go full-bleed inside rounded frames.
- Never stretch, filter or tint product photos.

## 7. This site will NEVER
- Use generic floating blob illustrations, abstract 3D shapes, or generated people, packs or labels.
- Use purple or blue-to-purple gradients, or any gradient on text.
- Add drop shadows nobody asked for, or glassmorphism.
- Copy Amul's polka-dot border, mascot style or any other brand's look.
- Show app-download pop-ups, countdown timers or fake "only 2 left" pressure.
- Put prices in grey or under 15px, or hide the Add button behind a hover.
- Use emoji as section icons, or stock photos of people who aren't APRA's.
- Use lorem ipsum or invented claims. Every fact comes from APRA.

## 8. References
- twobrothersindiashop.com and farmdidi.com, sent by Khyati: size on the card, full-width button, background that changes. Take the ease of use, never their photos, words or marks.
- APRA's Canva: "Apra Instagram Ads" and the product file.
