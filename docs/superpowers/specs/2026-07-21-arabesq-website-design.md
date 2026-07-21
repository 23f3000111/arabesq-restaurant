# Arabesq Restaurant & Catering — Website Design Spec

**Date:** 2026-07-21
**Status:** Approved (design), pending spec review
**Reference build:** `../khan_baba_pakistani_cuisine` (Royal / "main" variant)

---

## 1. Goal

Build a marketing + online-ordering website for **Arabesq Restaurant & Catering**, a
Middle-Eastern / Arabic restaurant in Seksyen 7, Shah Alam, Selangor. The site reuses the
Khan Baba Royal design (layout, animations, component architecture) but is **re-themed to
Arabesq's own brand** and populated with Arabesq content, menu and photography.

## 2. Strategy: retheme, don't rebuild

Copy the Khan Baba **Royal** variant into `arabesq/` and reskin it by redefining the
Tailwind **color tokens** and the CSS gradients/ornaments, then swap all content/data and
photos. Every component references *semantic* classes (`gold`, `emerald`, `cream`,
`crimson`, `night`), so changing token values reskins the whole site without rewriting
component markup.

- **Drop** the "Ember" variant: delete `src/ember/`, `ember.html`, and the second Rollup
  entry in `vite.config.js`. Single `index.html` entry only.
- Keep the stack: React 18 + Vite 5 + Tailwind 3, `framer-motion`, `gsap`, `lucide-react`.

## 3. Brand & palette — "Desert Luxe" (dark)

Dark, elegant theme that matches Arabesq's gold+charcoal logo and their moody food
photography. **Token names are kept**; only their values change.

| Token (kept name) | New Arabesq value |
|---|---|
| `night` | `#120D08` (espresso-black base) |
| `teal` | `#1C140D` |
| `emerald.DEFAULT` | `#2A1F14` (warm charcoal-brown surface) |
| `emerald.deep` | `#160F09` |
| `emerald.light` | `#3A2B1B` |
| `gold.DEFAULT` | `#C79A3E` |
| `gold.light` | `#E4C36A` |
| `gold.soft` | `#F0D98A` |
| `gold.dark` | `#8C6B24` |
| `cream` | `#F4EEE2` (warm ivory) |
| `crimson.DEFAULT` | `#B0532B` (terracotta spice) |
| `crimson.light` | `#C86B3E` |
| `crimson.dark` | `#7E3A1C` |
| `saffron` | `#E8A317` (unchanged) |

**Files that hardcode the old palette (must be updated to match tokens):**
- `tailwind.config.js` — color values + `backgroundImage` gradients (`gold-grad` keeps,
  `emerald-grad` → brown gradient, `radial-gold` keeps).
- `src/index.css` — `body` background gradients, `body::before` texture SVG, scrollbar,
  `.glass`, `.card-surface`, `.btn-*` (btn-gold text color `text-emerald-deep` still valid
  since token remapped; verify contrast).
- `index.html` — `theme-color` meta → `#120D08`, fonts, title, description, favicon.

## 4. Typography

Keep **Cinzel** (display) + **Cormorant Garamond** (script/eyebrow) + **Poppins** (sans).
**Add Amiri** for the Arabic tagline. Update the Google Fonts `<link>` in `index.html`:

```
Cinzel:wght@400;500;600;700;800;900
Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600
Poppins:wght@300;400;500;600;700
Amiri:wght@400;700
```

Add `arabic: ['Amiri', 'serif']` to `fontFamily` in `tailwind.config.js`.

## 5. Signature brand motif

Replace Khan Baba's Mughal-lattice motifs with Arabesq's **8-pointed arabesque star**:
- `src/index.css` `body::before` texture → an 8-point-star tile SVG (gold stroke, low opacity).
- `src/components/ui/Ornaments.jsx` → redraw the ornament SVGs as 8-pointed stars / arabesque
  rosettes.

## 6. Content / data files

### `src/data/info.js` — BRAND
- `name`: "Arabesq"
- `tagline`: "Restaurant & Catering"
- `arabicTagline`: "أصل المذاق العربي" (new field, rendered in Amiri)
- `positioning`: authentic Arabic / Middle-Eastern cuisine — mandi, charcoal grill, shawarma,
  mezze, fresh juices.
- `story`: Middle-Eastern hospitality in the heart of Shah Alam; slow-cooked mandi, charcoal
  mashawi, freshly baked Arabic bread.
- **Placeholders (flagged for user to confirm):**
  - `phoneDisplay`: `+60 XX-XXX XXXX`, `phoneTel` / `whatsapp`: placeholder digits.
  - `addressLine1/2/3`: "Jalan Kristal, Seksyen 7", "40000 Shah Alam", "Selangor, Malaysia".
  - `hours`: placeholder (e.g. Daily 11:00 AM – 12:00 AM) — confirm.
- **Real data (given):**
  - `social.instagram`: `https://www.instagram.com/arabesq_shahalam/`
  - `social.facebook`: `https://www.facebook.com/profile.php?id=100089555404236`
  - `mapsEmbed`: the provided Arabesq Shah Alam Google Maps embed URL.
  - `mapsLink`: `https://www.google.com/maps/place/Arabesq+Restaurant+Shah+Alam`
- `STATS`: Halal-certified, N+ dishes, guests served, guest rating (adapt values).

### `src/data/menu.js` — CATEGORIES (Middle-Eastern; RM prices, illustrative)
1. **Signature Mandi & Rice** — Lamb Mandi, Chicken Mandi, Kabsa, Mandi Rice (plain).
2. **Charcoal Grill · Mashawi** — Mixed Grill Platter, Shish Taouk, Lamb Kofta, Shish Kebab,
   Grilled Chicken.
3. **Shawarma & Wraps** — Chicken Shawarma, Beef Shawarma, Shawarma Plate, Arabic Wrap.
4. **Mezze & Starters** — Hummus, Mutabbal, Falafel, Fattoush, Tabbouleh, Sambousek, Mixed Mezze.
5. **Signature Stews** — the slow-cooked house stew (marag/madfoon-style), Lamb Haneeth.
6. **Arabic Breads** — Khubz (Arabic bread), Cheese Pita, Garlic Bread.
7. **Desserts** — Kunafa, Baklava, Umm Ali, Luqaimat.
8. **Fresh Juices & Drinks** — Mint Lemonade, Mango, Avocado, Watermelon, Arabic Coffee (Qahwa),
   Karak Tea, Soft Drinks.

`SET_LUNCH` → **keep the block and its component**, relabel as a **Set Combo / Family Feast**
value offer (e.g. mandi + mezze + drink). Do not remove it. `TAG_META` unchanged
(`bestseller`, `popular`, `chef`, `spicy`, `veg`); add nothing new. Prices marked illustrative
in a code comment; user can correct.

### `src/data/gallery.js` — GALLERY
Reference real Arabesq photos copied to `public/images/`. Hand-pick hero + featured; remaining
photos populate the masonry gallery with `span` sizing preserved.

### `src/data/testimonials.js` — TESTIMONIALS
Rewrite 5 reviews for Arabesq with Malaysian names and Shah Alam-area locations (Seksyen 7,
Setia Alam, Kota Kemuning, Subang, i-City), referencing mandi/shawarma/kunafa.

## 7. Photography

Source: `arabesq/UI images/` (28 `.jpg` files + `logo.jpg`). During implementation:
1. Copy `logo.jpg` → `public/images/logo.jpg` (favicon + navbar/footer logo).
2. Copy the food/interior photos → `public/images/` with clean, descriptive filenames.
3. View the photos as needed to assign a hero image, ~6–8 featured menu-item photos, and the
   gallery set. Photos whose dish is ambiguous go to the gallery with generic-but-fitting titles.

## 8. Sections (unchanged layout from Khan Baba `App.jsx`)

Loader → Navbar → Hero → Marquee → About → **Deals (reframed: Catering packages + set offer)**
→ Menu → Gallery → Reviews → Reservation → LocationContact → Footer, plus **CartDrawer**,
**Checkout**, **WhatsAppBot**.

- **Deals** (`src/components/Deals.jsx`): reframe copy around **catering** (events, weddings,
  corporate) since Arabesq is "Restaurant & Catering", plus any set offer. Layout unchanged.
- **Checkout**: keeps Khan Baba behavior — assembles a **WhatsApp order message** (no real
  payment gateway).
- **Reservation**: table booking + catering enquiry via WhatsApp/form (unchanged mechanism).

## 9. Component text audit

Beyond data files, these components contain **hardcoded Khan Baba copy** to update (brand name,
Pakistani-specific words, "Kuala Lumpur"/"TTDI", tandoor/nihari references): `Hero`, `Marquee`,
`About`, `Deals`, `Menu`, `Gallery`, `Reviews`, `Reservation`, `LocationContact`, `Footer`,
`Navbar`, `Loader`, `WhatsAppBot`. Implementation must grep for `Khan Baba`, `Pakistani`,
`nihari`, `tandoor`, `TTDI`, `Kuala Lumpur`, `Mughal` and replace with Arabesq equivalents.

## 10. Out of scope

- Real payment processing (checkout → WhatsApp message only, as in reference).
- Backend / CMS / database. Static data files only.
- The "Ember" design variant (deleted).
- Real phone/hours/exact street address (placeholders until user confirms).

## 11. Acceptance criteria

- `npm install && npm run dev` serves the site with **no console errors**.
- No visible "Khan Baba", "Pakistani", or Pakistani-dish text remains anywhere.
- Palette reads as gold + charcoal-brown + terracotta (no green surfaces remain).
- Arabesq logo shows in navbar, footer, favicon; 8-point star motif visible.
- Real Instagram, Facebook, and Maps embed are wired and correct.
- Menu, gallery, reviews render from the new data files; cart add/checkout → WhatsApp works.
- Responsive (mobile → desktop) and respects `prefers-reduced-motion`.
- `npm run build` succeeds.

## 12. Notes

- `arabesq/` is **not a git repository**, so the design doc is written but not committed.
  (Offer to `git init` if version control is wanted.)
