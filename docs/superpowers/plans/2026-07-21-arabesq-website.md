# Arabesq Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Arabesq Restaurant & Catering website by copying the Khan Baba "Royal" React site into `arabesq/` and re-theming it (palette, fonts, motif) plus swapping all content, menu, photos and copy for Arabesq.

**Architecture:** Retheme-not-rebuild. Every component uses semantic Tailwind color tokens (`gold`, `emerald`, `cream`, `crimson`, `night`, `teal`), so redefining those token *values* reskins the whole site. Content lives in `src/data/*.js`; hardcoded copy lives in components and is replaced via a mapping table. The "Ember" variant is deleted.

**Tech Stack:** React 18, Vite 5, Tailwind 3, framer-motion, gsap, lucide-react. Single `index.html` entry.

## Global Constraints

- Project root: `c:/Users/hp/Desktop/All-Mockup/arabesq` (NOT a git repo — no commits; each task ends with a build/grep/visual verification instead).
- Reference source (read-only): `c:/Users/hp/Desktop/All-Mockup/khan_baba_pakistani_cuisine`.
- No new runtime dependencies beyond what Khan Baba already declares.
- Verification replaces unit tests (static marketing site; no test runner — adding one is out of scope/YAGNI). The gates are: `npm run build` succeeds, targeted `grep` returns nothing, dev server renders with no console errors.
- Currency `RM`. Menu prices are illustrative — mark with a code comment.
- Placeholders (phone, hours, exact street) must be obviously fake so the user knows to replace them.
- Real data to wire verbatim:
  - Instagram: `https://www.instagram.com/arabesq_shahalam/`
  - Facebook: `https://www.facebook.com/profile.php?id=100089555404236`
  - Maps embed: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.7488907408733!2d101.485165!3d3.0747812999999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc53cb231c5943%3A0x519791e6dfb653db!2sArabesq%20Restaurant%20Shah%20Alam!5e1!3m2!1sen!2sin!4v1784602841172!5m2!1sen!2sin`
- Brand facts: Name "Arabesq", tagline "Restaurant & Catering", Arabic tagline `أصل المذاق العربي`, Middle-Eastern/Arabic cuisine, Seksyen 7, Shah Alam, Selangor.

---

### Task 1: Scaffold — copy Khan Baba into arabesq/, strip Ember, install, boot

**Files:**
- Create (copy): `arabesq/{src,public,index.html,package.json,package-lock.json,postcss.config.js,tailwind.config.js,vite.config.js}`
- Delete: `arabesq/src/ember/`, `arabesq/ember.html`
- Modify: `arabesq/vite.config.js`, `arabesq/package.json`

**Interfaces:**
- Produces: a running Vite dev app at `http://localhost:5173` still showing Khan Baba content (baseline before retheme).

- [ ] **Step 1: Copy reference files into arabesq/ (excluding node_modules, dist, docs, UI images)**

```bash
cd "c:/Users/hp/Desktop/All-Mockup"
for item in src public index.html package.json package-lock.json postcss.config.js tailwind.config.js vite.config.js; do
  cp -r "khan_baba_pakistani_cuisine/$item" "arabesq/$item"
done
```

- [ ] **Step 2: Delete the Ember variant**

```bash
cd "c:/Users/hp/Desktop/All-Mockup/arabesq"
rm -rf src/ember ember.html
```

- [ ] **Step 3: Make vite single-entry** — replace `arabesq/vite.config.js` entirely with:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
})
```

- [ ] **Step 4: Rename the package** — in `arabesq/package.json` change:

```json
  "name": "arabesq-restaurant-catering",
```

- [ ] **Step 5: Install dependencies**

```bash
cd "c:/Users/hp/Desktop/All-Mockup/arabesq"
npm install
```

Expected: completes with no errors; `node_modules/` created.

- [ ] **Step 6: Verify the build works (baseline)**

Run: `npm run build`
Expected: `vite build` succeeds, `dist/` produced, no errors. (Content is still Khan Baba — that's fine.)

- [ ] **Step 7: Verify no Ember references break the build**

Run: `grep -rn "ember" arabesq/index.html arabesq/vite.config.js` (from `All-Mockup`)
Expected: no matches.

---

### Task 2: Retheme — palette tokens, gradients, fonts, background motif

**Files:**
- Modify: `arabesq/tailwind.config.js`
- Modify: `arabesq/src/index.css`
- Modify: `arabesq/index.html`

**Interfaces:**
- Consumes: token names from Task 1 (`gold`, `emerald`, `cream`, `crimson`, `night`, `teal`, `saffron`).
- Produces: the "Desert Luxe" theme (gold + charcoal-brown + terracotta). Token *names unchanged* so all components keep working.

- [ ] **Step 1: Replace the color + font blocks in `tailwind.config.js`**

Remove the entire `// --- Ember & Smoke ...` color group. Set the Royal color group and fonts to:

```js
      colors: {
        night: '#120D08',
        teal: '#1C140D',
        emerald: {
          DEFAULT: '#2A1F14',
          deep: '#160F09',
          light: '#3A2B1B',
        },
        gold: {
          DEFAULT: '#C79A3E',
          light: '#E4C36A',
          soft: '#F0D98A',
          dark: '#8C6B24',
        },
        cream: '#F4EEE2',
        crimson: {
          DEFAULT: '#B0532B',
          light: '#C86B3E',
          dark: '#7E3A1C',
        },
        saffron: '#E8A317',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        script: ['"Cormorant Garamond"', 'serif'],
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['Amiri', 'serif'],
      },
```

Also delete the Ember font entries (`anton`, `grotesk`, `mono`).

- [ ] **Step 2: Update `backgroundImage` gradients in `tailwind.config.js`**

```js
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg, #F0D98A 0%, #C79A3E 45%, #8C6B24 100%)',
        'emerald-grad': 'linear-gradient(160deg, #2A1F14 0%, #1C140D 60%, #120D08 100%)',
        'radial-gold': 'radial-gradient(circle at 50% 0%, rgba(199,154,62,0.18), transparent 60%)',
      },
```

- [ ] **Step 3: Retheme `src/index.css`** — replace the `body`, `body::before`, scrollbar, `.glass`, `.card-surface` rules:

`body` background:
```css
body {
  margin: 0;
  font-family: 'Poppins', system-ui, sans-serif;
  color: #f4eee2;
  background-color: #120d08;
  background-image:
    radial-gradient(circle at 15% -10%, rgba(199, 154, 62, 0.1), transparent 45%),
    radial-gradient(circle at 90% 5%, rgba(58, 43, 27, 0.5), transparent 40%),
    linear-gradient(170deg, #1c140d 0%, #120d08 55%, #160f09 100%);
  background-attachment: fixed;
  overflow-x: hidden;
}
```

`body::before` — 8-pointed arabesque star tile (replace the whole rule):
```css
body::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%23C79A3E' stroke-width='1'%3E%3Cpath d='M32 4 L39 18 L54 18 L44 30 L50 46 L32 38 L14 46 L20 30 L10 18 L25 18 Z'/%3E%3Crect x='24' y='24' width='16' height='16' transform='rotate(45 32 32)'/%3E%3C/g%3E%3C/svg%3E");
}
```

Scrollbar thumb + track:
```css
::-webkit-scrollbar-track { background: #120d08; }
::-webkit-scrollbar-thumb {
  background: linear-gradient(#c79a3e, #8c6b24);
  border-radius: 99px;
  border: 2px solid #120d08;
}
::-webkit-scrollbar-thumb:hover { background: #e4c36a; }
```

`::selection`:
```css
::selection { background: rgba(199, 154, 62, 0.3); color: #fff; }
```

`.glass` and `.card-surface`:
```css
  .glass {
    background: rgba(42, 31, 20, 0.55);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(199, 154, 62, 0.22);
  }
```
```css
  .card-surface {
    background: linear-gradient(165deg, rgba(58, 43, 27, 0.35), rgba(22, 15, 9, 0.85));
    border: 1px solid rgba(199, 154, 62, 0.18);
  }
```

Also update `.text-gold-grad` / `.text-gold-shimmer` gradient stops from `#d4af37`→`#c79a3e` and `#a8842a`→`#8c6b24` (keep the light `#f0d98a`/`#fff4cf` highlights).

- [ ] **Step 4: Update `index.html`** — head:

```html
    <link rel="icon" type="image/jpeg" href="/images/logo.jpg" />
    <meta name="theme-color" content="#120D08" />
    <meta name="description" content="Arabesq Restaurant & Catering — authentic Arabic & Middle-Eastern cuisine in Seksyen 7, Shah Alam. Mandi, charcoal mashawi, shawarma, mezze & fresh juices. Dine in, order online or book catering." />
    <title>Arabesq — Restaurant & Catering · Shah Alam</title>
```

Replace the Google Fonts `<link>` href with:
```
https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cinzel:wght@400;500;600;700;800;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Poppins:wght@300;400;500;600;700&display=swap
```

- [ ] **Step 5: Verify** — `cd arabesq && npm run build`; then `npm run dev` and confirm: background is dark brown (not green), buttons/gold accents render, no console errors. Build must succeed.

---

### Task 3: Brand data — `src/data/info.js`

**Files:**
- Modify: `arabesq/src/data/info.js`

**Interfaces:**
- Produces: `BRAND` (with new `arabicTagline` field) and `STATS`, consumed by About, Deals, Footer, WhatsAppBot, LocationContact, Reservation, CartContext.

- [ ] **Step 1: Replace `src/data/info.js` entirely**

```js
// Arabesq brand data — single source of truth.
// NOTE: phone, hours and exact street are PLACEHOLDERS — confirm with the owner.
export const BRAND = {
  name: 'Arabesq',
  tagline: 'Restaurant & Catering',
  arabicTagline: 'أصل المذاق العربي',
  positioning: 'Authentic Arabic & Middle-Eastern cuisine — mandi, charcoal mashawi, shawarma and mezze, made the traditional way.',
  story:
    'Arabesq brings the warmth of Arabian hospitality to Shah Alam. From fragrant lamb mandi slow-cooked over aromatic rice to charcoal-kissed mashawi, creamy hummus and freshly baked Arabic bread — every dish carries the true taste of the Middle East. Dine in, take away, or let us cater your next gathering.',
  phoneDisplay: '+60 XX-XXX XXXX',       // PLACEHOLDER — confirm
  phoneTel: '+60000000000',              // PLACEHOLDER — confirm
  whatsapp: '60000000000',               // PLACEHOLDER — confirm (wa.me format)
  addressLine1: 'Jalan Kristal, Seksyen 7',
  addressLine2: '40000 Shah Alam',
  addressLine3: 'Selangor, Malaysia',
  addressFull: 'Jalan Kristal, Seksyen 7, 40000 Shah Alam, Selangor, Malaysia',
  hours: [
    { day: 'Monday – Sunday', time: '11:00 AM – 12:00 AM' }, // PLACEHOLDER — confirm
  ],
  setLunch: 'Family Feast · available all day',
  currency: 'RM',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100089555404236',
    instagram: 'https://www.instagram.com/arabesq_shahalam/',
  },
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.7488907408733!2d101.485165!3d3.0747812999999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc53cb231c5943%3A0x519791e6dfb653db!2sArabesq%20Restaurant%20Shah%20Alam!5e1!3m2!1sen!2sin!4v1784602841172!5m2!1sen!2sin',
  mapsLink: 'https://www.google.com/maps/place/Arabesq+Restaurant+Shah+Alam',
}

export const STATS = [
  { value: 100, suffix: '%', label: 'Halal Kitchen' },
  { value: 50, suffix: '+', label: 'Dishes on the Menu' },
  { value: 8, suffix: 'k+', label: 'Happy Guests Served' },
  { value: 4.7, suffix: '★', label: 'Average Guest Rating', decimals: 1 },
]
```

- [ ] **Step 2: Verify** — `grep -n "Khan Baba\|Pakistani\|TTDI" src/data/info.js` returns nothing; `npm run build` succeeds.

---

### Task 4: Menu data — `src/data/menu.js`

**Files:**
- Modify: `arabesq/src/data/menu.js`

**Interfaces:**
- Consumes: nothing.
- Produces: `CATEGORIES` (array of `{id,name,kicker,blurb,items:[{id,name,desc,price,image?,tags,serves?,variants?}]}`), `SET_LUNCH` (`{price,discount,window,includes,meals}`), `TAG_META`. Consumed by `Menu.jsx`, `MenuCard.jsx`, `Deals.jsx`. `image` fields are back-filled in Task 5.

- [ ] **Step 1: Replace `src/data/menu.js` entirely**

```js
// Arabesq menu. Prices in MYR (RM) — ILLUSTRATIVE, confirm with the owner.
// `image` paths (added in the gallery task) live in /public/images.

export const CATEGORIES = [
  {
    id: 'mandi',
    name: 'Signature Mandi & Rice',
    kicker: 'the centrepiece',
    blurb: 'Fragrant long-grain rice slow-steamed with tender meat and Arabian spices — our proudest table.',
    items: [
      { id: 'md-lamb-mandi', name: 'Lamb Mandi', desc: 'Slow-cooked lamb on aromatic smoked rice with raisins & special sauce. Good for 2.', price: 45, tags: ['bestseller', 'chef'], serves: '1–2 pax' },
      { id: 'md-chicken-mandi', name: 'Chicken Mandi', desc: 'Tender chicken over fragrant mandi rice with Arabian spice & house sauce.', price: 22, tags: ['bestseller'] },
      { id: 'md-lamb-kabsa', name: 'Lamb Kabsa', desc: 'Spiced Saudi-style rice cooked with lamb, tomato & dried lime.', price: 48, tags: ['popular'] },
      { id: 'md-chicken-kabsa', name: 'Chicken Kabsa', desc: 'Aromatic kabsa rice with roasted chicken & warm spices.', price: 23, tags: [] },
      { id: 'md-rice-plain', name: 'Mandi Rice (Plain)', desc: 'Smoked, lightly spiced rice to pair with any grill.', price: 8, tags: ['veg'] },
    ],
  },
  {
    id: 'grill',
    name: 'Charcoal Grill · Mashawi',
    kicker: 'from the coals',
    blurb: 'Marinated and finished over live charcoal — the heart of Arabian grill.',
    items: [
      { id: 'gr-mixed-grill', name: 'Mixed Grill Platter', desc: 'Shish taouk, lamb kofta, shish kebab & grilled chicken with rice, bread & sauces. Good for 2–3.', price: 89, tags: ['bestseller', 'chef'], serves: '2–3 pax' },
      { id: 'gr-shish-taouk', name: 'Shish Taouk', desc: 'Char-grilled marinated chicken skewers, tender and smoky. 3 skewers.', price: 28, tags: ['popular'] },
      { id: 'gr-lamb-kofta', name: 'Lamb Kofta', desc: 'Minced lamb seasoned with herbs & spices, grilled on skewers.', price: 26, tags: ['spicy'] },
      { id: 'gr-shish-kebab', name: 'Lamb Shish Kebab', desc: 'Cubed lamb marinated overnight & charcoal-grilled. 3 skewers.', price: 32, tags: [] },
      { id: 'gr-half-chicken', name: 'Grilled Half Chicken', desc: 'Charcoal-grilled half chicken in Arabian marinade with garlic sauce.', price: 24, tags: [] },
    ],
  },
  {
    id: 'shawarma',
    name: 'Shawarma & Wraps',
    kicker: 'street-style',
    blurb: 'Thin-sliced, spit-roasted meat wrapped fresh with garlic sauce & pickles.',
    items: [
      { id: 'sh-chicken-wrap', name: 'Chicken Shawarma Wrap', desc: 'Spit-roasted chicken, garlic sauce & pickles in warm Arabic bread.', price: 12, tags: ['bestseller'] },
      { id: 'sh-beef-wrap', name: 'Beef Shawarma Wrap', desc: 'Marinated beef shawarma with tahini, pickles & fresh vegetables.', price: 14, tags: ['popular'] },
      { id: 'sh-plate', name: 'Shawarma Plate', desc: 'Generous shawarma over fries or rice with salad & two sauces.', price: 22, tags: [] },
      { id: 'sh-mixed-wrap', name: 'Arabic Mixed Wrap', desc: 'Chicken & beef shawarma combined with house sauces.', price: 15, tags: ['spicy'] },
    ],
  },
  {
    id: 'mezze',
    name: 'Mezze & Starters',
    kicker: 'to begin',
    blurb: 'Cold and hot mezze to share — the traditional Arabian opening.',
    items: [
      { id: 'mz-hummus', name: 'Hummus', desc: 'Creamy chickpea & tahini dip finished with olive oil. Served with bread.', price: 12, tags: ['veg', 'popular'] },
      { id: 'mz-mutabbal', name: 'Mutabbal', desc: 'Smoky char-grilled eggplant blended with tahini & garlic.', price: 13, tags: ['veg'] },
      { id: 'mz-falafel', name: 'Falafel', desc: 'Crisp fried chickpea patties with tahini sauce. 6 pcs.', price: 10, tags: ['veg'] },
      { id: 'mz-fattoush', name: 'Fattoush', desc: 'Crisp salad with sumac, herbs & toasted bread in lemon dressing.', price: 12, tags: ['veg'] },
      { id: 'mz-tabbouleh', name: 'Tabbouleh', desc: 'Parsley, bulgur, tomato & mint tossed in lemon & olive oil.', price: 12, tags: ['veg'] },
      { id: 'mz-sambousek', name: 'Sambousek', desc: 'Golden pastry parcels filled with spiced meat or cheese. 4 pcs.', price: 11, tags: [] },
      { id: 'mz-mixed-mezze', name: 'Mixed Mezze Platter', desc: 'Hummus, mutabbal, falafel, sambousek & salad — a sharing board.', price: 32, tags: ['chef'], serves: '2–3 pax' },
    ],
  },
  {
    id: 'stews',
    name: 'Signature Stews',
    kicker: 'slow-cooked',
    blurb: 'Deeply spiced Arabian stews simmered the traditional way.',
    items: [
      { id: 'st-lamb-haneeth', name: 'Lamb Haneeth', desc: 'Yemeni-style lamb slow-cooked until it falls off the bone, served with rice.', price: 42, tags: ['chef'] },
      { id: 'st-marag', name: 'Marag (Arabic Lamb Soup)', desc: 'Aromatic clear lamb broth with warm spices — comforting and rich.', price: 18, tags: ['popular'] },
      { id: 'st-madfoon', name: 'Madfoon', desc: 'Buried, slow-roasted spiced meat over fragrant rice.', price: 40, tags: [] },
    ],
  },
  {
    id: 'breads',
    name: 'Arabic Breads',
    kicker: 'from the oven',
    blurb: 'Freshly baked to order — the perfect scoop for every dip.',
    items: [
      { id: 'br-khubz', name: 'Khubz (Arabic Bread)', desc: 'Warm, soft flatbread baked fresh.', price: 4, tags: ['veg'] },
      { id: 'br-cheese-pita', name: 'Cheese Pita', desc: 'Oven-baked pita filled with melted cheese.', price: 10, tags: ['veg'] },
      { id: 'br-garlic-bread', name: 'Garlic Bread', desc: 'Toasted bread brushed with garlic & herbs.', price: 8, tags: ['veg'] },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    kicker: 'a sweet finish',
    blurb: 'Honey, pistachio and rose — the Arabian way to end a meal.',
    items: [
      { id: 'ds-kunafa', name: 'Kunafa', desc: 'Crisp shredded pastry over melted cheese, soaked in sweet syrup.', price: 16, tags: ['bestseller'] },
      { id: 'ds-baklava', name: 'Baklava', desc: 'Layered filo with pistachio & honey. 4 pcs.', price: 12, tags: ['popular'] },
      { id: 'ds-umm-ali', name: 'Umm Ali', desc: 'Warm Egyptian bread pudding with nuts & cream.', price: 14, tags: ['chef'] },
      { id: 'ds-luqaimat', name: 'Luqaimat', desc: 'Golden crisp dumplings drizzled with date syrup.', price: 10, tags: [] },
    ],
  },
  {
    id: 'drinks',
    name: 'Fresh Juices & Drinks',
    kicker: 'to refresh',
    blurb: 'Freshly pressed juices and traditional Arabian brews.',
    items: [
      { id: 'dr-mint-lemonade', name: 'Mint Lemonade', desc: 'Freshly blended lemon & mint cooler.', price: 10, tags: ['veg', 'popular'] },
      { id: 'dr-mango', name: 'Fresh Mango Juice', desc: 'Thick, sweet fresh mango.', price: 11, tags: ['veg'] },
      { id: 'dr-avocado', name: 'Avocado Juice', desc: 'Creamy avocado blended smooth.', price: 12, tags: ['veg'] },
      { id: 'dr-watermelon', name: 'Watermelon Juice', desc: 'Chilled fresh watermelon.', price: 10, tags: ['veg'] },
      { id: 'dr-qahwa', name: 'Arabic Coffee (Qahwa)', desc: 'Lightly spiced traditional Arabian coffee with cardamom.', price: 8, tags: ['veg'] },
      { id: 'dr-karak', name: 'Karak Tea', desc: 'Spiced milk tea brewed strong.', price: 6, tags: ['veg'] },
      { id: 'dr-soft', name: 'Soft Drink', desc: 'Chilled canned soft drinks.', price: 4, tags: ['veg'] },
    ],
  },
]

// "Family Feast" value combo (rendered by Deals.jsx).
export const SET_LUNCH = {
  price: 99,
  discount: 'BEST VALUE',
  window: 'Available all day · dine-in or takeaway',
  includes: 'Serves 4 — includes rice, bread & 4 drinks',
  meals: [
    'Lamb or Chicken Mandi',
    'Mixed Grill selection',
    'Hummus & Mutabbal',
    'Fresh Arabic Bread',
    'Falafel & Salad',
    '4 Fresh Juices',
  ],
}

export const TAG_META = {
  bestseller: { label: 'Bestseller', kind: 'gold' },
  popular: { label: 'Popular', kind: 'gold' },
  chef: { label: "Chef's Pick", kind: 'crimson' },
  spicy: { label: 'Spicy', kind: 'spicy' },
  veg: { label: 'Veg', kind: 'veg' },
}
```

- [ ] **Step 2: Verify** — `grep -n "Khan Baba\|nihari\|biryani\|Pakistani" src/data/menu.js` returns nothing; `npm run build` succeeds.

---

### Task 5: Photos + gallery + testimonials data

**Files:**
- Create: `arabesq/public/images/*` (copied from `arabesq/UI images/`)
- Modify: `arabesq/src/data/gallery.js`, `arabesq/src/data/testimonials.js`
- Modify (back-fill `image:`): `arabesq/src/data/menu.js`
- Modify (image `src` + `alt`): `Hero.jsx`, `About.jsx`, `Deals.jsx`, `Reservation.jsx` (they hardcode Khan Baba image paths)

**Interfaces:**
- Consumes: `CATEGORIES` item ids from Task 4.
- Produces: `GALLERY` (array of `{src,title,span}`), `TESTIMONIALS` (array of `{name,location,rating,quote}`), and populated `image:` fields on featured menu items.

- [ ] **Step 1: Copy Arabesq photos into public/images (keep original names; overwrite logo)**

```bash
cd "c:/Users/hp/Desktop/All-Mockup/arabesq"
cp "UI images/logo.jpg" public/images/logo.jpg
cp "UI images/"*.jpg public/images/
# remove the leftover Khan Baba food photos so nothing stale is referenced
rm -f public/images/bbq-platter.jpg public/images/biryani.jpg public/images/buffet.jpg \
      public/images/butter-chicken.jpg public/images/chapli-kabab.jpg public/images/fish-tikka.jpg \
      public/images/lamb-chops.webp public/images/nihari.jpg public/images/tikka-boti.jpg
```

- [ ] **Step 2: View the copied photos and pick assignments**

Use the Read tool on the files in `public/images/` (they're the `4762…_n.jpg` etc. names). Identify:
  - ONE hero image (an appetising signature dish or a warm interior/plated spread).
  - ~6–8 clear single-dish photos to attach to menu items (mandi, mixed grill, shawarma, hummus/mezze, kunafa, a juice, a stew).
  - The rest (including ambience/interior shots) for the gallery.
Record the exact filenames for each choice before editing.

- [ ] **Step 3: Back-fill `image:` on featured items in `src/data/menu.js`**

For each dish you matched to a photo, add an `image: '/images/<exact-filename>.jpg'` field to that item object. Only add images you actually identified; leave others without an `image`.

- [ ] **Step 4: Replace `src/data/gallery.js`**

Structure (fill `src` with your chosen gallery filenames; vary `span` among `'wide' | 'tall' | 'normal'` for the masonry rhythm, roughly one `wide` and one `tall` per ~5 items):

```js
// Arabesq gallery — real photography from /public/images.
export const GALLERY = [
  { src: '/images/<file-1>.jpg', title: 'Signature Lamb Mandi', span: 'wide' },
  { src: '/images/<file-2>.jpg', title: 'Charcoal Mashawi', span: 'tall' },
  { src: '/images/<file-3>.jpg', title: 'Fresh Mezze', span: 'normal' },
  { src: '/images/<file-4>.jpg', title: 'Shawarma, Wrapped Fresh', span: 'normal' },
  { src: '/images/<file-5>.jpg', title: 'Sweet Kunafa', span: 'normal' },
  { src: '/images/<file-6>.jpg', title: 'The Arabesq Table', span: 'tall' },
  { src: '/images/<file-7>.jpg', title: 'Freshly Baked Bread', span: 'normal' },
  { src: '/images/<file-8>.jpg', title: 'Fresh Juices', span: 'normal' },
  { src: '/images/<file-9>.jpg', title: 'Warm Hospitality', span: 'wide' },
]
```
Titles must match what the photo actually shows — rename to fit if a chosen image is, e.g., an interior.

- [ ] **Step 5: Replace `src/data/testimonials.js`**

```js
export const TESTIMONIALS = [
  { name: 'Nurul A.', location: 'Seksyen 7, Shah Alam', rating: 5,
    quote: 'The lamb mandi is incredible — the rice is so fragrant and the meat just falls apart. Finally authentic Arabic food close to home.' },
  { name: 'Aiman R.', location: 'Setia Alam', rating: 5,
    quote: 'Ordered the mixed grill platter for the family. Everything was smoky and fresh, and the garlic sauce is dangerously good. We cleared the whole board.' },
  { name: 'Sofea K.', location: 'Kota Kemuning', rating: 5,
    quote: 'Their hummus and mutabbal are the real deal, and the kunafa is the best I have had in Shah Alam. Warm service too.' },
  { name: 'Daniel Tan', location: 'Subang Jaya', rating: 4,
    quote: 'Great chicken shawarma wrap — generous and well seasoned. The mint lemonade is so refreshing. Will be back to try the haneeth.' },
  { name: 'Farah I.', location: 'i-City, Shah Alam', rating: 5,
    quote: 'We had Arabesq cater a family kenduri. The mandi and grilled platters were a hit with everyone. Smooth, professional and delicious.' },
]
```

- [ ] **Step 6: Repoint hardcoded component images** (these files reference deleted Khan Baba paths):

- `src/components/Hero.jsx:126` — `src="/images/bbq-platter.jpg"` → your hero filename; `alt="Khan Baba char-grilled BBQ platter"` → `alt="Arabesq signature lamb mandi"`.
- `src/components/About.jsx` — `/images/buffet.jpg` → a spread/interior filename (alt "A lavish Arabic spread at Arabesq"); `/images/nihari.jpg` → a dish filename (alt "Slow-cooked lamb mandi").
- `src/components/Deals.jsx` — `/images/biryani.jpg` → a mandi/grill filename (alt "Arabesq Family Feast").
- `src/components/Reservation.jsx:50` — `/images/tikka-boti.jpg` → an interior/dining filename (alt "Dining at Arabesq").

- [ ] **Step 7: Verify** — from `arabesq/`: `grep -rn "bbq-platter\|biryani\|buffet\|butter-chicken\|chapli\|fish-tikka\|lamb-chops\|nihari\|tikka-boti" src` returns nothing. `npm run build` succeeds. `npm run dev` → gallery + menu images all load (no broken images in the browser network tab).

---

### Task 6: Component copy audit — replace all remaining Khan Baba text

**Files (modify):** `src/components/Hero.jsx`, `Marquee.jsx`, `About.jsx`, `Deals.jsx`, `Navbar.jsx`, `Footer.jsx`, `Loader.jsx`, `WhatsAppBot.jsx`, `Gallery.jsx`, `Reviews.jsx`, `Reservation.jsx`, `LocationContact.jsx`, `Checkout.jsx`, `src/context/CartContext.jsx`, `src/components/ui/Ornaments.jsx`

**Interfaces:** consumes `BRAND` copy conventions from Task 3. Produces zero Khan Baba/Pakistani references.

Apply these exact replacements (read each file first, then edit):

- [ ] **Step 1: Hero.jsx**
  - Eyebrow `Authentic since the first flame` → `Authentic Arabian flavours`
  - `<span className="block text-gold-shimmer">Pakistani Cuisine</span>` → `Arabian Cuisine`
  - `<span className="block text-cream/90">in Kuala Lumpur</span>` → `in Shah Alam`
  - Paragraph `100% original recipes, traditional spices and breads freshly baked in the tandoor — from charcoal-kissed BBQ to slow-simmered nihari. Order online or book your table.` → `Fragrant mandi, charcoal-grilled mashawi, fresh shawarma and mezze — the true taste of the Middle East. Order online, dine in, or book us for catering.`
  - `100% Halal · Charcoal BBQ` → `100% Halal · Charcoal Grill`
  - `Glo Damansara, TTDI` → `Seksyen 7, Shah Alam`
  - `4.6 · loved by KL` → `4.7 · loved in Shah Alam`
  - Floating badge circle text `KB` → `AR`; `Signature Platter` stays; `Good for 2–3 · RM159` → `Lamb Mandi · from RM45`

- [ ] **Step 2: Marquee.jsx** — replace the `ITEMS` array with:
```js
const ITEMS = [
  '100% Halal',
  'Charcoal Mashawi',
  'Freshly Baked Arabic Bread',
  'Authentic Arabian Spices',
  'Lamb Mandi',
  'Fresh Shawarma & Mezze',
  'Seksyen 7 · Shah Alam',
]
```

- [ ] **Step 3: About.jsx** — `SectionTitle` `title="A 100% Original Taste of Pakistan"` → `title="A True Taste of Arabia"`. The `Est. / KL` badge → `Est. / Shah Alam` (keep two lines). (Images handled in Task 5.)

- [ ] **Step 4: Deals.jsx** — reframe from set-lunch to Family Feast + catering:
  - Eyebrow `Weekday treat` → `Feasts & catering`
  - Heading `Set Lunch at just {price}` → `Family Feast from {price}` (keep the `{BRAND.currency}{SET_LUNCH.price.toFixed(2)}` gold span)
  - Buttons `Order the Set Lunch` → `Order the Feast`; `Reserve for Lunch` → `Enquire Catering`
  - Second offer card: `also this season` → `for your events`; `Ramadan Iftar Menu` → `Arabesq Catering`; body `Special platters, BBQ, dates & desserts — available through the holy month.` → `Weddings, kenduri & corporate events — full Arabian spreads delivered and set up.`

- [ ] **Step 5: Navbar.jsx**
  - `alt="Khan Baba logo"` → `alt="Arabesq logo"`
  - `KHAN BABA` → `ARABESQ`; `Pakistani Cuisine` → `Restaurant & Catering`
  - Delete the entire "Concept II" `<a href="/ember.html" …>…</a>` block (the Ember variant is gone).

- [ ] **Step 6: Footer.jsx**
  - `alt="Khan Baba logo"` → `alt="Arabesq logo"`; `KHAN BABA` → `ARABESQ`; `Pakistani Cuisine` → `Restaurant & Catering`
  - Blurb `100% original Pakistani cuisine in the heart of Kuala Lumpur — charcoal BBQ, slow-cooked curries & freshly baked breads.` → `Authentic Arabic & Middle-Eastern cuisine in Shah Alam — mandi, charcoal mashawi, shawarma & freshly baked breads.`
  - Copyright `© {year} Khan Baba Pakistani Cuisine. All rights reserved.` → `© {year} Arabesq Restaurant & Catering. All rights reserved.`
  - `Crafted with care · Halal · Kuala Lumpur, Malaysia` → `Crafted with care · Halal · Shah Alam, Malaysia`

- [ ] **Step 7: Loader.jsx** — `KHAN BABA` → `ARABESQ`; `Pakistani Cuisine` → `Restaurant & Catering`. Import `KBMark` still renders; it will be updated in Step 12 (Ornaments) — no change to the import here.

- [ ] **Step 8: WhatsAppBot.jsx** — replace the `FLOW` copy:
  - start.bot[0]: `Assalamu alaikum! 👋 Welcome to Arabesq — authentic Arabian cuisine in Shah Alam.`
  - menu.bot[0]: `Great choice! Our menu spans mandi, charcoal mashawi, shawarma, mezze & desserts. 😋`
  - popular.bot[1]: `• Lamb Mandi — RM45\n• Mixed Grill Platter — RM89\n• Chicken Shawarma Wrap — RM12\n• Hummus — RM12\n• Kunafa — RM16`
  - location.bot[0]: `📍 We're at Jalan Kristal, Seksyen 7, Shah Alam, Selangor.`
  - location.bot[1]: `🕚 Open daily 11:00 AM – 12:00 AM.\n☎ +60 XX-XXX XXXX` (placeholder)
  - nudge button: `<span className="font-600">Khan Baba</span>` → `Arabesq`
  - `aria-label="Open Khan Baba chat"` → `"Open Arabesq chat"`; `aria-label="Khan Baba chat"` → `"Arabesq chat"`; header `Khan Baba Restaurant` → `Arabesq Restaurant`

- [ ] **Step 9: Gallery.jsx** — `SectionTitle` blurb `Charcoal, spice and colour — a glimpse of what lands on your table.` → `Charcoal, spice and Arabian colour — a glimpse of what lands on your table.` (title "From Our Kitchen" is fine).

- [ ] **Step 10: Reservation.jsx** — `'Sent from the Khan Baba website 🍽️'` → `'Sent from the Arabesq website 🍽️'`. (Image alt handled in Task 5.) If any heading references Khan Baba, replace with Arabesq.

- [ ] **Step 11: LocationContact.jsx** — `title="Find Us in Kuala Lumpur"` → `title="Find Us in Shah Alam"`; blurb `Dine in at Glo Damansara, or order in — we're open late, every day.` → `Dine in at Seksyen 7, Shah Alam, or order in — we're open late, every day.`; iframe `title="Khan Baba Restaurant location on Google Maps"` → `"Arabesq Restaurant location on Google Maps"`.

- [ ] **Step 12: Checkout.jsx** — `Shukriya for choosing Khan Baba!` → `Shukran for choosing Arabesq!`

- [ ] **Step 13: CartContext.jsx** — `'Pickup at Glo Damansara, TTDI'` → `'Pickup at Seksyen 7, Shah Alam'`; `'Sent from the Khan Baba website 🍽️'` → `'Sent from the Arabesq website 🍽️'`.

- [ ] **Step 14: Ornaments.jsx** — update the comment `Shared gold ornamental SVGs — the Mughal-arch signature motif.` → `… the arabesque 8-point-star signature motif.` Rename the exported `KBMark` component to `ARMark` and update its two importers (`Loader.jsx`, and any other). Redraw `KBMark`/`ARMark`'s inner glyph as an 8-pointed star (reuse the star path from `index.css` Step 3, scaled to the SVG's viewBox) instead of the "KB"/arch. Keep `CornerFlourish` and `OrnamentDivider` exports and their signatures unchanged (only the motif art may be refined to arabesque stars).

- [ ] **Step 15: Final grep gate** — from `arabesq/`:
```bash
grep -rni "khan baba\|pakistani\|nihari\|tandoor\|ttdi\|kuala lumpur\|glo damansara\|mughal\|biryani\|\bKB\b" src index.html
```
Expected: no matches (the only allowed hit is inside code identifiers you intentionally kept, e.g. none — resolve any remaining).

- [ ] **Step 16: Verify** — `npm run build` succeeds; `npm run dev` and click through: navbar/loader/hero/marquee/about/deals/menu/gallery/reviews/reservation/footer all read "Arabesq" with Arabic-cuisine copy; WhatsApp bot flow shows Arabesq text; cart add → checkout composes a WhatsApp message mentioning Arabesq. No console errors.

---

### Task 7: Whole-site verification pass

**Files:** none (verification only).

- [ ] **Step 1: Clean build** — `cd arabesq && npm run build`. Expected: success, no warnings about missing modules/assets.

- [ ] **Step 2: Brand-leak grep** — run the Task 6 Step 15 grep across `src`, `index.html`, and `public` filenames. Expected: nothing.

- [ ] **Step 3: Asset check** — `npm run dev`, open the site, and in the browser Network tab confirm no 404s for `/images/*`. Every menu/gallery/hero/about/deals image resolves.

- [ ] **Step 4: Responsive + motion** — resize to mobile width: navbar collapses to the hamburger, hero stacks, gallery/menu reflow. Confirm `prefers-reduced-motion` still loads the site (loader shortens). No horizontal scroll.

- [ ] **Step 5: Interactions** — add items to cart, open cart drawer, proceed to checkout, confirm the generated WhatsApp text is Arabesq-branded and includes the Seksyen 7 pickup line. Open the WhatsApp bot and walk one full branch. Confirm Instagram/Facebook/Maps links open the correct Arabesq pages.

- [ ] **Step 6: Report** — summarise to the user: what's live, and the explicit PLACEHOLDERS still needing real values (phone, hours, exact street number, and any menu prices to confirm).

---

## Self-Review

**Spec coverage:** Strategy/scaffold → T1. Palette/fonts/motif → T2. `info.js` (real socials/maps + flagged placeholders) → T3. 8-category menu + Family Feast → T4. Photos/gallery/reviews + image repointing → T5. Component copy audit (Deals→catering, all brand strings) → T6. Acceptance criteria (build, grep-clean, responsive, cart→WhatsApp) → T7. All spec sections mapped.

**Placeholder scan:** The only "placeholders" are intentional, clearly-marked BRAND values (phone/hours/street) and the `<file-N>` gallery slots that Task 5 Step 2–4 fills after viewing real photos — both are explicit data-gathering steps, not unspecified work. Data-file code is complete and literal.

**Type consistency:** `BRAND`, `STATS`, `CATEGORIES`, `SET_LUNCH`, `TAG_META`, `GALLERY`, `TESTIMONIALS` shapes match their reference consumers (verified against About/Deals/Menu/MenuCard/Footer/Reviews). `KBMark`→`ARMark` rename is applied at the export and both import sites (T6 S7, S14). Token names are unchanged, so component class references stay valid.
