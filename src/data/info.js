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
