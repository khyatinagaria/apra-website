# APRA Store Design Spec, version 3

Status: adopted 2026-12-24 at Khyati's request. Every page of the store follows these rules.

## 1. Direction
**Aesthetic family:** editorial poster. Quiet white pages with large type, interrupted by flat, bold product posters.

**Reference era:** hand-painted Indian shop signs and mid-century printed food tins: one flat colour, one big Hindi word, one real pack. APRA's own Canva ads already speak this language, so they are the source, not another brand's site.

**The rule that holds it together:** the page is quiet, the posters are loud. Interface parts never borrow poster colours, and posters never contain interface colours other than their one button.

## 2. Colour

### Tokens
```css
:root {
  color-scheme: light;
  --bg: #FFFFFF;
  --surface: #F7F5F2;
  --border: #E4DFD8;         /* decorative lines only */
  --border-strong: #857A73;  /* inputs, selects, size buttons */
  --text: #211A18;
  --text-muted: #665C57;
  --accent: #E31E24;         /* APRA Red, brand kit: fills only */
  --accent-press: #B9141A;
  --accent-text: #C4161C;    /* red words and icons */
  --on-accent: #FEFEFE;      /* APRA White, brand kit */
}

[data-theme="dark"] {
  color-scheme: dark;
  --bg: #17110F;
  --surface: #241B18;
  --border: #3D322D;
  --border-strong: #85766D;
  --text: #F6EFE7;
  --text-muted: #B9ABA1;
  --accent: #E31E24;
  --accent-press: #B9141A;
  --accent-text: #FF7A74;
  --on-accent: #FEFEFE;
}
```
**Dark is defined but switched off.** Khyati asked on 2026-11-18 for a light store on every device. Do not add `prefers-color-scheme` or a theme switch unless Khyati asks. The dark tokens are there so the choice stays open.

### Contrast, measured
WCAG AA needs 4.5:1 for text, 3:1 for large text and for the edges of controls.

| Pair | Needs | Light, on bg / surface | Dark, on bg / surface |
|---|---|---|---|
| `--text` | 4.5 | 17.13 / 15.75 | 16.39 / 14.79 |
| `--text-muted` | 4.5 | 6.49 / 5.97 | 8.37 / 7.55 |
| `--accent-text` | 4.5 | 6.04 / 5.55 | 7.38 / 6.66 |
| `--border-strong` | 3 | 4.18 / 3.84 | 4.28 / 3.86 |
| `--accent` as a shape | 3 | 4.69 / 4.31 | 3.99 / 3.60 |
| `--on-accent` on `--accent` | 4.5 | 4.65 | 4.65 |
| `--on-accent` on `--accent-press` | 4.5 | 6.55 | 6.55 |

- `--accent` on `--surface` is 4.31, below the limit for small text. Red words always use `--accent-text`.
- `--border` is about 1.3:1 on purpose. It may separate things, but never be the only sign that something is a control.

### Accent usage caps
- Red covers at most **10% of any screen**, not counting packs and posters.
- **One filled red button per product card, and one per other section.** Every other button is outlined.
- Red is allowed on: the main buy button, the cart count, the selected state, form errors (always with words).
- Red is not allowed on: full-width bands, the footer, headings, icons used as decoration, borders at rest.
- No second accent. Green appears only on WhatsApp buttons (`--whatsapp`, `#1B7F46`, white text 5.04:1) and on real packs.

### Poster colours
Wall, table, word and text colours come from each Canva ad and live in `ART` in `index.html`. Use them only on slides, round category buttons and product pictures. At most **one full-width poster per screen height**.

## 3. Type

| Role | Font | Use |
|---|---|---|
| Heading | Radley 400 | Page and section headings, poster lines. Never bold, never all capitals. |
| Body and prices | Nunito Sans 400, 600, 700, 800 | Text, buttons, prices, product names. |
| Hindi | Noto Sans Devanagari 500, 700 | Product names in Hindi, poster words at 700. |
| Mono | Courier Prime 400 | FSSAI number, order number, batch or test details. |

- **Prices are never set in mono.** ₹300 must read as three hundred at a glance, so prices use Nunito Sans with `font-variant-numeric: tabular-nums`, weight 700 or more.
- Courier Prime was chosen because its zero has no slash or dot, and it looks like the date stamp on a pack.
- Radley's own numerals sit at uneven heights. Set large figures in Nunito Sans 800.

```css
:root {
  --font-heading: Radley, "Noto Sans Devanagari", Georgia, serif;
  --font-body: "Nunito Sans", "Noto Sans Devanagari", system-ui, sans-serif;
  --font-hindi: "Noto Sans Devanagari", system-ui, sans-serif;
  --font-mono: "Courier Prime", "Courier New", monospace;
}
```

### Scale: 16px base, ratio 1.25
| Token | Size | Line height | Use |
|---|---|---|---|
| `--step-small` | 0.9rem (14.4px, the one size off the ratio) | 1.45 | Labels, notes. Nothing goes smaller. |
| `--step-0` | 1rem | 1.6 | Body, buttons |
| `--step-1` | 1.25rem | 1.4 | Card price, lead text |
| `--step-2` | 1.563rem | 1.25 | Small headings |
| `--step-3` | 1.953rem | 1.2 | Section headings on phones |
| `--step-4` | 2.441rem | 1.15 | Section headings on computers |
| `--step-5` | 3.052rem | 1.08 | Page titles |
| `--step-6` | 3.815rem | 1.05 | Poster lines on computers |

On phones each heading drops one step. Hindi at heading sizes needs a line height of at least 1.3, or the vowel signs are cut. Text lines stop at 65 characters.

## 4. Spacing
Base unit 8px, with 4px for joining an icon to its word.

```css
:root {
  --space-1: 4px;  --space-2: 8px;  --space-3: 16px; --space-4: 24px;
  --space-5: 40px; --space-6: 64px; --space-7: 104px;
  --radius-control: 8px; --radius-card: 12px;
}
```
- Inside a group: 8 or 16. Between groups: 24 or 40. Between sections: 64 on phones, 104 on computers.
- The space above a heading is at least twice the space below it.
- Vary section height. Three sections in a row must not share the same height and layout.
- Content runs the full width of the screen, with side margins of 14px on phones and 3% of the screen width (at least 20px) above that. Product cards go 5 across from 1600px wide. Posters run edge to edge.
- Every tap target is at least 44px.

## 5. Borders or whitespace
Ask in this order and stop at the first yes.

1. **Can someone type in it or choose with it?** Use `--border-strong`, 1.5px.
2. **Is it one of several things to compare side by side?** Use a card with a 1px `--border`.
3. **Is it a list of rows?** Use 1px lines between rows, none around the outside.
4. **Anything else?** Whitespace only.

- Never a border and a surface colour on the same box.
- Never a card inside a card.
- No shadows on interface parts. Only a pack may cast one, because it stands on something.

## 6. Components
| Component | Rule |
|---|---|
| Main button | Red fill, 48px high, 8px corners. Says what happens: "Add to cart", not "Buy". |
| Second button | `--border-strong` outline, no fill. |
| Product card | Picture, name and price on one row, Hindi name, size, button. No icons, stars or badges apart from the Vedanti Natural or "Coming soon" tag. |
| Benefits picture | Appears on hover on a computer and on a tap on the product page: white wall, dark band in the ad colour, badges around the pack, one-liner in the band. The layout is Khyati's own shreekhand design. Badges use only APRA's words (`good` and `line` in `catalogue.js`); no medical claims, such as "for diabetes". Under 440px wide, the words sit below the icons so they stay readable. |
| Size control | Menu on cards, buttons on the product page. Selected is red outline plus `--accent-text`. |
| Category belt | One sliding row of round posters. It pauses under a mouse, a finger or keyboard focus, and stays still for people who turned motion off. |
| Poster | One line, one product with its size and price, one Hindi word, one Add to cart button. |
| Proof block | One fact, its source, and a document or photo when there is one. Mono for numbers copied from a document. |
| Inputs | 48px, label above, error in words under the field. |
| Enquire now | Outlined button under Add to cart on every product page. Opens a form (quantity, name, mobile, message) that sends the enquiry to APRA on WhatsApp. |
| Footer | `--surface` with normal text and one 1px line. |

Focus is always visible: 3px outline in `--text`, 2px away from the control.

## 7. Motion
150 to 250ms for hover, background change and cart count. Entrances and presses use `--ease-out` (`cubic-bezier(0.23,1,0.32,1)`).

- **Press:** every button scales to 0.97 while held (steppers 0.9), so a tap answers the moment the finger lands.
- **Hover** only under `(hover: hover) and (pointer: fine)`, so it never sticks after a tap on a phone.
- **Home entrance, once per visit** (added 2026-12-25 at Khyati's request): the headline rises first, the pack follows at 120ms, the price line at 200ms, the buttons at 250ms; the Hindi word only fades. The first two rows of product cards rise once when the grid first scrolls into view. Never on sorting, filtering or search.
- **Enquiry form:** a centred dialog on computers (220ms in, 160ms out), a sheet from the bottom on phones (380ms in, 240ms out).
- Apart from these, only the category belt moves by itself. Nothing moves under `prefers-reduced-motion`.

## 8. Never
- A claim, number, review or photo of a person that APRA has not supplied.
- Generated packs, labels or people. Generated backgrounds show food only.
- A row of round icons saying "natural", "pure" or "fresh".
- Gradients on the interface, glass effects, floating shapes.
- Countdown timers or "only 2 left".
- Another brand's photos, words or marks.

## 9. Home page order
Posters, category belt, all products, proof, before you order, Instagram. "Most ordered" and "how bilona ghee is made" join once APRA supplies real best sellers and the real method. Morning-to-dinner shelves were tried and removed at Khyati's request on 2026-12-24. Khyati's strategy document has the reasons.
