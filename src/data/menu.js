// Arabesq menu. Prices in MYR (RM) — ILLUSTRATIVE, confirm with the owner.
// `image` paths live in /public/images. `nutri` = indicative per-serving values.

export const CATEGORIES = [
  {
    id: 'mandi',
    name: 'Signature Mandi & Rice',
    kicker: 'the centrepiece',
    blurb: 'Fragrant long-grain rice slow-steamed with tender meat and Arabian spices — our proudest table.',
    items: [
      { id: 'md-lamb-mandi', name: 'Lamb Mandi', desc: 'Slow-cooked lamb on aromatic smoked rice with raisins & special sauce. Good for 2.', price: 45, tags: ['bestseller', 'chef'], serves: '1–2 pax', nutri: { kcal: 780, protein: '42 g', carbs: '68 g', fat: '34 g' } },
      { id: 'md-chicken-mandi', name: 'Chicken Mandi', desc: 'Tender chicken over fragrant mandi rice with Arabian spice & house sauce.', price: 22, tags: ['bestseller'], nutri: { kcal: 640, protein: '38 g', carbs: '66 g', fat: '22 g' } },
      { id: 'md-lamb-kabsa', name: 'Lamb Kabsa', desc: 'Spiced Saudi-style rice cooked with lamb, tomato & dried lime.', price: 48, tags: ['popular'], nutri: { kcal: 760, protein: '40 g', carbs: '70 g', fat: '32 g' } },
      { id: 'md-chicken-kabsa', name: 'Chicken Kabsa', desc: 'Aromatic kabsa rice with roasted chicken & warm spices.', price: 23, tags: [], nutri: { kcal: 630, protein: '36 g', carbs: '68 g', fat: '20 g' } },
      { id: 'md-rice-plain', name: 'Mandi Rice (Plain)', desc: 'Smoked, lightly spiced rice to pair with any grill.', price: 8, tags: ['veg'], nutri: { kcal: 320, protein: '6 g', carbs: '60 g', fat: '6 g' } },
    ],
  },
  {
    id: 'grill',
    name: 'Charcoal Grill · Mashawi',
    kicker: 'from the coals',
    blurb: 'Marinated and finished over live charcoal — the heart of Arabian grill.',
    items: [
      { id: 'gr-mixed-grill', name: 'Mixed Grill Platter', desc: 'Shish taouk, lamb kofta, shish kebab & grilled chicken with rice, bread & sauces. Good for 2–3.', price: 89, tags: ['bestseller', 'chef'], serves: '2–3 pax', image: 'images/478508658_565552703106572_8513782673115068079_n.jpg', nutri: { kcal: 1150, protein: '82 g', carbs: '40 g', fat: '62 g' } },
      { id: 'gr-shish-taouk', name: 'Shish Taouk', desc: 'Char-grilled marinated chicken skewers, tender and smoky. 3 skewers.', price: 28, tags: ['popular'], nutri: { kcal: 420, protein: '44 g', carbs: '8 g', fat: '22 g' } },
      { id: 'gr-lamb-kofta', name: 'Lamb Kofta', desc: 'Minced lamb seasoned with herbs & spices, grilled on skewers.', price: 26, tags: ['spicy'], nutri: { kcal: 480, protein: '34 g', carbs: '10 g', fat: '34 g' } },
      { id: 'gr-shish-kebab', name: 'Lamb Shish Kebab', desc: 'Cubed lamb marinated overnight & charcoal-grilled. 3 skewers.', price: 32, tags: [], nutri: { kcal: 520, protein: '46 g', carbs: '6 g', fat: '34 g' } },
      { id: 'gr-half-chicken', name: 'Grilled Half Chicken', desc: 'Charcoal-grilled half chicken in Arabian marinade with garlic sauce.', price: 24, tags: [], nutri: { kcal: 560, protein: '52 g', carbs: '4 g', fat: '36 g' } },
    ],
  },
  {
    id: 'shawarma',
    name: 'Shawarma & Wraps',
    kicker: 'street-style',
    blurb: 'Thin-sliced, spit-roasted meat wrapped fresh with garlic sauce & pickles.',
    items: [
      { id: 'sh-chicken-wrap', name: 'Chicken Shawarma Wrap', desc: 'Spit-roasted chicken, garlic sauce & pickles in warm Arabic bread.', price: 12, tags: ['bestseller'], image: 'images/695263019_917180321277140_6079842796329883055_n.jpg', nutri: { kcal: 480, protein: '28 g', carbs: '44 g', fat: '20 g' } },
      { id: 'sh-beef-wrap', name: 'Beef Shawarma Wrap', desc: 'Marinated beef shawarma with tahini, pickles & fresh vegetables.', price: 14, tags: ['popular'], nutri: { kcal: 540, protein: '30 g', carbs: '44 g', fat: '26 g' } },
      { id: 'sh-plate', name: 'Shawarma Plate', desc: 'Generous shawarma over fries or rice with salad & two sauces.', price: 22, tags: [], nutri: { kcal: 680, protein: '40 g', carbs: '58 g', fat: '30 g' } },
      { id: 'sh-mixed-wrap', name: 'Arabic Mixed Wrap', desc: 'Chicken & beef shawarma combined with house sauces.', price: 15, tags: ['spicy'], nutri: { kcal: 560, protein: '34 g', carbs: '44 g', fat: '26 g' } },
    ],
  },
  {
    id: 'mezze',
    name: 'Mezze & Starters',
    kicker: 'to begin',
    blurb: 'Cold and hot mezze to share — the traditional Arabian opening.',
    items: [
      { id: 'mz-hummus', name: 'Hummus', desc: 'Creamy chickpea & tahini dip finished with olive oil. Served with bread.', price: 12, tags: ['veg', 'popular'], image: 'images/476835594_562003826794793_6465724424720270589_n.jpg', nutri: { kcal: 320, protein: '10 g', carbs: '30 g', fat: '18 g' } },
      { id: 'mz-mutabbal', name: 'Mutabbal', desc: 'Smoky char-grilled eggplant blended with tahini & garlic.', price: 13, tags: ['veg'], nutri: { kcal: 280, protein: '6 g', carbs: '20 g', fat: '20 g' } },
      { id: 'mz-falafel', name: 'Falafel', desc: 'Crisp fried chickpea patties with tahini sauce. 6 pcs.', price: 10, tags: ['veg'], nutri: { kcal: 350, protein: '12 g', carbs: '34 g', fat: '18 g' } },
      { id: 'mz-fattoush', name: 'Fattoush', desc: 'Crisp salad with sumac, herbs & toasted bread in lemon dressing.', price: 12, tags: ['veg'], nutri: { kcal: 180, protein: '5 g', carbs: '22 g', fat: '9 g' } },
      { id: 'mz-tabbouleh', name: 'Tabbouleh', desc: 'Parsley, bulgur, tomato & mint tossed in lemon & olive oil.', price: 12, tags: ['veg'], nutri: { kcal: 160, protein: '4 g', carbs: '20 g', fat: '8 g' } },
      { id: 'mz-sambousek', name: 'Sambousek', desc: 'Golden pastry parcels filled with spiced meat or cheese. 4 pcs.', price: 11, tags: [], nutri: { kcal: 340, protein: '12 g', carbs: '30 g', fat: '20 g' } },
      { id: 'mz-mixed-mezze', name: 'Mixed Mezze Platter', desc: 'Hummus, mutabbal, falafel, sambousek & salad — a sharing board.', price: 32, tags: ['chef'], serves: '2–3 pax', nutri: { kcal: 620, protein: '20 g', carbs: '52 g', fat: '36 g' } },
    ],
  },
  {
    id: 'stews',
    name: 'Signature Stews',
    kicker: 'slow-cooked',
    blurb: 'Deeply spiced Arabian stews simmered the traditional way.',
    items: [
      { id: 'st-lamb-haneeth', name: 'Lamb Haneeth', desc: 'Yemeni-style lamb slow-cooked until it falls off the bone, served with rice.', price: 42, tags: ['chef'], image: 'images/476013390_562009056794270_848557564565464181_n.jpg', nutri: { kcal: 720, protein: '48 g', carbs: '24 g', fat: '46 g' } },
      { id: 'st-marag', name: 'Marag (Arabic Lamb Soup)', desc: 'Aromatic clear lamb broth with warm spices — comforting and rich.', price: 18, tags: ['popular'], nutri: { kcal: 220, protein: '22 g', carbs: '8 g', fat: '12 g' } },
      { id: 'st-madfoon', name: 'Madfoon', desc: 'Buried, slow-roasted spiced meat over fragrant rice.', price: 40, tags: [], nutri: { kcal: 700, protein: '46 g', carbs: '40 g', fat: '40 g' } },
    ],
  },
  {
    id: 'breads',
    name: 'Arabic Breads',
    kicker: 'from the oven',
    blurb: 'Freshly baked to order — the perfect scoop for every dip.',
    items: [
      { id: 'br-khubz', name: 'Khubz (Arabic Bread)', desc: 'Warm, soft flatbread baked fresh.', price: 4, tags: ['veg'], nutri: { kcal: 180, protein: '6 g', carbs: '34 g', fat: '2 g' } },
      { id: 'br-cheese-pita', name: 'Cheese Pita', desc: 'Oven-baked pita filled with melted cheese.', price: 10, tags: ['veg'], nutri: { kcal: 320, protein: '12 g', carbs: '34 g', fat: '14 g' } },
      { id: 'br-garlic-bread', name: 'Garlic Bread', desc: 'Toasted bread brushed with garlic & herbs.', price: 8, tags: ['veg'], nutri: { kcal: 260, protein: '6 g', carbs: '32 g', fat: '12 g' } },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    kicker: 'a sweet finish',
    blurb: 'Honey, pistachio and rose — the Arabian way to end a meal.',
    items: [
      { id: 'ds-kunafa', name: 'Kunafa', desc: 'Crisp shredded pastry over melted cheese, soaked in sweet syrup.', price: 16, tags: ['bestseller'], nutri: { kcal: 420, protein: '8 g', carbs: '52 g', fat: '20 g' } },
      { id: 'ds-baklava', name: 'Baklava', desc: 'Layered filo with pistachio & honey. 4 pcs.', price: 12, tags: ['popular'], nutri: { kcal: 360, protein: '6 g', carbs: '42 g', fat: '20 g' } },
      { id: 'ds-umm-ali', name: 'Umm Ali', desc: 'Warm Egyptian bread pudding with nuts & cream.', price: 14, tags: ['chef'], nutri: { kcal: 400, protein: '9 g', carbs: '46 g', fat: '20 g' } },
      { id: 'ds-luqaimat', name: 'Luqaimat', desc: 'Golden crisp dumplings drizzled with date syrup.', price: 10, tags: [], nutri: { kcal: 340, protein: '4 g', carbs: '54 g', fat: '12 g' } },
    ],
  },
  {
    id: 'drinks',
    name: 'Fresh Juices & Drinks',
    kicker: 'to refresh',
    blurb: 'Freshly pressed juices and traditional Arabian brews.',
    items: [
      { id: 'dr-mint-lemonade', name: 'Mint Lemonade', desc: 'Freshly blended lemon & mint cooler.', price: 10, tags: ['veg', 'popular'], nutri: { kcal: 120, protein: '0 g', carbs: '30 g', fat: '0 g' } },
      { id: 'dr-mango', name: 'Fresh Mango Juice', desc: 'Thick, sweet fresh mango.', price: 11, tags: ['veg'], nutri: { kcal: 160, protein: '1 g', carbs: '39 g', fat: '1 g' } },
      { id: 'dr-avocado', name: 'Avocado Juice', desc: 'Creamy avocado blended smooth.', price: 12, tags: ['veg'], nutri: { kcal: 240, protein: '3 g', carbs: '28 g', fat: '14 g' } },
      { id: 'dr-watermelon', name: 'Watermelon Juice', desc: 'Chilled fresh watermelon.', price: 10, tags: ['veg'], nutri: { kcal: 90, protein: '1 g', carbs: '22 g', fat: '0 g' } },
      { id: 'dr-qahwa', name: 'Arabic Coffee (Qahwa)', desc: 'Lightly spiced traditional Arabian coffee with cardamom.', price: 8, tags: ['veg'], nutri: { kcal: 10, protein: '0 g', carbs: '2 g', fat: '0 g' } },
      { id: 'dr-karak', name: 'Karak Tea', desc: 'Spiced milk tea brewed strong.', price: 6, tags: ['veg'], nutri: { kcal: 140, protein: '4 g', carbs: '22 g', fat: '5 g' } },
      { id: 'dr-soft', name: 'Soft Drink', desc: 'Chilled canned soft drinks.', price: 4, tags: ['veg'], nutri: { kcal: 140, protein: '0 g', carbs: '39 g', fat: '0 g' } },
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
