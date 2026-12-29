// ═══════════════════════════════════════════════════════════════════
//  SAVIA SECRETS (SS) — STUDIO CONFIGURATION
//  Update WhatsApp, Instagram, hours, location, and pricing right here.
//  Every button, booking slip, and footer link updates automatically!
// ═══════════════════════════════════════════════════════════════════

export const STUDIO = {
  name: 'Savia Secrets',
  monogram: 'SS',
  tagline: 'Luxury Beauty Salon',
  city: 'Lagos',
  address: 'Private Suite, Victoria Island, Lagos',
  hours: 'Tue — Sun · 09:00 — 19:00',
  hoursNote: 'By appointment only',

  // ── Contact Placeholders (Swap these anytime!) ──
  whatsappNumber: '2348012345678', // International format, digits only, no +
  whatsappDisplay: '+234 801 234 5678',
  instagramHandle: 'saviasecrets.lashes', // Without @
  instagramUrl: 'https://instagram.com/saviasecrets.lashes',
  email: 'hello@saviasecrets.com',

  // Default quick-chat message
  defaultWhatsAppMessage:
    "Hi Savia Secrets! I'd love to inquire about booking a lash session with you.",
}

// Helper to construct a WhatsApp URL with pre-filled message
export function getWhatsAppUrl(message = STUDIO.defaultWhatsAppMessage) {
  return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

// ── Signature Lash Menu & Lookbook Data ──
export const LASH_STYLES = [
  {
    id: 'classic',
    index: '01',
    name: 'Classic',
    subtitle: 'Effortless Silk 1:1',
    category: 'Natural',
    duration: '1h 45m',
    retention: '3–4 wks',
    price: '$55',
    infillPrice: '$35',
    curlOptions: ['C', 'CC', 'D'],
    density: 2,
    drama: 1,
    description:
      'One featherlight silk extension bonded seamlessly to each natural lash. Refined, weightless, and indistinguishable from your best morning mascara.',
    idealFor: 'Everyday polish, first-time clients, and understated elegance.',
    image:
      'https://images.pexels.com/photos/7131572/pexels-photo-7131572.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Close-up showcasing refined, naturally separated Classic 1:1 lash extensions',
    badge: 'Timeless Favorite',
    tone: '#EAE0D8',
  },
  {
    id: 'hybrid',
    index: '02',
    name: 'Hybrid',
    subtitle: 'Textured Artistry Blend',
    category: 'Balanced',
    duration: '2h 00m',
    retention: '3–4 wks',
    price: '$75',
    infillPrice: '$48',
    curlOptions: ['CC', 'D', 'L'],
    density: 3,
    drama: 3,
    description:
      'Our most requested signature. A bespoke harmony of single classic lashes and hand-fanned volume wisps for soft, fluttery dimension without heaviness.',
    idealFor: 'Brides, soft glam lovers, and anyone craving airy fullness.',
    image:
      'https://images.pexels.com/photos/36930354/pexels-photo-36930354.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Close-up of airy, textured Hybrid eyelash extension artistry',
    badge: 'Most Requested',
    tone: '#EADCD6',
  },
  {
    id: 'wispy',
    index: '03',
    name: 'Wispy Cat-Eye',
    subtitle: 'Staggered Spikes & Lift',
    category: 'Editorial',
    duration: '2h 15m',
    retention: '3–4 wks',
    price: '$85',
    infillPrice: '$52',
    curlOptions: ['D', 'L', 'M'],
    density: 4,
    drama: 4,
    description:
      'Elongated outer corners sculpted with delicate staggered spikes to create an unmistakable, sultry lifted silhouette inspired by runway editorial beauty.',
    idealFor: 'Almond eyes, photoshoots, and that coveted stripped-lash finish.',
    image:
      'https://images.pexels.com/photos/1249632/pexels-photo-1249632.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Editorial beauty portrait featuring wispy elongated eye makeup and lifted lashes',
    badge: 'Signature Set',
    tone: '#E5D3CE',
  },
  {
    id: 'volume',
    index: '04',
    name: 'Russian Volume',
    subtitle: 'Plush Velvet Fans',
    category: 'Glamour',
    duration: '2h 30m',
    retention: '4 wks',
    price: '$95',
    infillPrice: '$58',
    curlOptions: ['C', 'CC', 'D'],
    density: 4,
    drama: 4,
    description:
      'Hand-crafted 3D–5D ultra-fine fans wrapped delicately around every lash for a rich, pillowy lash line that feels like pure cashmere on the lid.',
    idealFor: 'Full glam silhouettes, sparse natural lashes, and lasting density.',
    image:
      'https://images.pexels.com/photos/35013077/pexels-photo-35013077.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Close-up application of plush handcrafted Russian Volume fans',
    badge: 'Studio Icon',
    tone: '#E1CCC7',
  },
  {
    id: 'mega',
    index: '05',
    name: 'Mega Volume',
    subtitle: 'Red-Carpet Couture',
    category: 'Dramatic',
    duration: '2h 45m',
    retention: '4–5 wks',
    price: '$115',
    infillPrice: '$68',
    curlOptions: ['CC', 'D', 'DD'],
    density: 5,
    drama: 5,
    description:
      'Maximum darkness, unapologetic fullness, and flawless tapered symmetry. Crafted exclusively with featherlight 0.03mm fibres to protect lash health.',
    idealFor: 'Events, vacations, and bold statement beauty.',
    image:
      'https://images.pexels.com/photos/16598516/pexels-photo-16598516.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Striking beauty portrait showcasing deep, dramatic lush eyelash fullness',
    badge: 'Couture Fullness',
    tone: '#D9C2BC',
  },
  {
    id: 'removal',
    index: '06',
    name: 'Lash Care & Refresh',
    subtitle: 'Infill · Removal · Lift',
    category: 'Maintenance',
    duration: '45m — 1h 15m',
    retention: 'As needed',
    price: 'From $25',
    infillPrice: 'Custom',
    curlOptions: ['Soft', 'Standard'],
    density: 1,
    drama: 1,
    description:
      'Gentle cream removal, purifying botanical lash baths, and seamless 2–3 week infills designed to keep your natural lashes thriving between sets.',
    idealFor: 'Returning guests, sensitive eyes, and healthy lash resets.',
    image:
      'https://images.pexels.com/photos/8558536/pexels-photo-8558536.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Flat lay of delicate false eyelashes and precision rose-gold tweezers',
    badge: 'Lash Health',
    tone: '#EFE5DC',
  },
]

export const MAPPING_STYLES = [
  { id: 'cat-eye', label: 'Cat Eye', note: 'Elongated outer lift' },
  { id: 'doll-eye', label: 'Doll Eye', note: 'Wide, bright centre' },
  { id: 'open-eye', label: 'Open Eye', note: 'Soft round balance' },
  { id: 'squirrel', label: 'Squirrel', note: 'Subtle arch lift' },
]

export const ADD_ONS = [
  { id: 'bath', label: 'Botanical Lash Bath', price: '+$10' },
  { id: 'bottom', label: 'Bottom Lash Accent', price: '+$20' },
  { id: 'brown', label: 'Espresso / Chocolate Tint', price: '+$15' },
  { id: 'express', label: 'After-Hours Priority Slot', price: '+$25' },
]

export const HERO_IMAGE =
  'https://images.pexels.com/photos/7083921/pexels-photo-7083921.jpeg?auto=compress&cs=tinysrgb&w=1400'

export const ATELIER_IMAGE =
  'https://images.pexels.com/photos/8558536/pexels-photo-8558536.jpeg?auto=compress&cs=tinysrgb&w=1200'

export const CRAFT_IMAGE =
  'https://images.pexels.com/photos/36930354/pexels-photo-36930354.jpeg?auto=compress&cs=tinysrgb&w=1200'

export const TESTIMONIALS = [
  {
    quote:
      'Savia Secrets mapped my eyes like a portrait artist. Three weeks later my hybrid set still wakes up looking effortlessly undone.',
    author: 'Amara O.',
    set: 'Hybrid · Cat Eye',
  },
  {
    quote:
      'I fell asleep during my Russian Volume session and woke up looking like I had stepped out of an editorial shoot. So gentle, zero stinging.',
    author: 'Chidinma E.',
    set: 'Russian Volume · Doll Eye',
  },
  {
    quote:
      'Everyone stops me to ask whose mascara I wear — and it is just my Classic set from Savia Secrets. Easily the prettiest studio in Lagos.',
    author: 'Sofia A.',
    set: 'Classic · Open Eye',
  },
]

export const GALLERY_STRIP = [
  {
    title: 'Classic 1:1',
    tag: 'Silk · Natural',
    image: 'https://images.pexels.com/photos/7131572/pexels-photo-7131572.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Airy Hybrid',
    tag: 'Wispy · Soft',
    image: 'https://images.pexels.com/photos/36930354/pexels-photo-36930354.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Atelier Calm',
    tag: 'Tools · Ritual',
    image: 'https://images.pexels.com/photos/8558536/pexels-photo-8558536.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Wispy Lift',
    tag: 'Editorial · Spikes',
    image: 'https://images.pexels.com/photos/1249632/pexels-photo-1249632.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Velvet Volume',
    tag: 'Hand-Fanned · Plush',
    image: 'https://images.pexels.com/photos/35013077/pexels-photo-35013077.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Mega Couture',
    tag: 'Statement · Bold',
    image: 'https://images.pexels.com/photos/16598516/pexels-photo-16598516.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
]
